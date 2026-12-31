#!/usr/bin/env node
/*
 * Static scan for common motion and interaction problems.
 * Usage: node motion-audit.mjs [paths…] [--json] [--strict]
 * Read-only, no dependencies, no network. Results are leads to review.
 * Add "motion-audit-ignore" in a comment on a line, or the line above, to skip it.
 */
import { readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const STYLE = new Set([".css", ".scss", ".sass", ".less", ".pcss"]);
const MARKUP = new Set([
  ".html",
  ".htm",
  ".vue",
  ".svelte",
  ".astro",
  ".jsx",
  ".tsx",
  ".js",
  ".ts",
  ".mjs",
]);
const SKIP = new Set([
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "vendor",
]);

const LAYOUT =
  /(?<![\w-])(?:(?:min-|max-)?(?:width|height|inline-size|block-size)|top|right|bottom|left|inset(?:-[\w-]+)?|margin(?:-[\w-]+)?|padding(?:-[\w-]+)?|font-size)(?![\w-])/;

export const RULES = {
  "missing-reduced-motion": [
    "high",
    "Motion is used, but nothing in the scanned files handles prefers-reduced-motion.",
  ],
  "zoom-blocked": [
    "high",
    "The viewport blocks zoom. Remove user-scalable=no and maximum-scale.",
  ],
  "focus-outline-removed": [
    "high",
    "The outline is removed without a matching :focus-visible outline in this file. Check other styles for an equivalent visible focus indicator.",
  ],
  "transition-all": [
    "medium",
    "Name the properties. This also animates layout and unintended changes.",
  ],
  "layout-animation": [
    "medium",
    "Animating layout can drop frames. Prefer transform, opacity, or clip-path.",
  ],
  "infinite-animation": [
    "medium",
    "Confirm this stops when the work ends, and under reduced motion.",
  ],
  "slow-transition": [
    "low",
    "Longer than 500 ms. Check that people are not kept waiting.",
  ],
  "scale-from-zero": [
    "low",
    "Entering from scale(0) looks unnatural. Start near 0.95 with a fade.",
  ],
  "permanent-will-change": [
    "low",
    "Keep will-change only while the element is about to move.",
  ],
};

const REDUCED =
  /prefers-reduced-motion|prefersReducedMotion|useReducedMotion|reducedMotion\s*=|motion-reduce:|motion-safe:/;

/** Blank out comments but keep offsets, so line numbers stay correct. */
const blank = (text) => text.replace(/[^\n]/g, " ");
const stripComments = (text) =>
  text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, blank);

/** Return the @keyframes blocks of a stylesheet with their offsets. */
function keyframes(css) {
  const blocks = [];
  for (const match of css.matchAll(/@(?:-webkit-)?keyframes\s+[\w-]+\s*\{/g)) {
    let depth = 1;
    let end = match.index + match[0].length;
    while (end < css.length && depth) {
      if (css[end] === "{") depth += 1;
      if (css[end] === "}") depth -= 1;
      end += 1;
    }
    blocks.push({ start: match.index, end, body: css.slice(match.index, end) });
  }
  return blocks;
}

export function scanText(text, extension) {
  const found = [];
  const lines = text.split("\n");
  const source = stripComments(text);
  const add = (rule, index) => {
    const line = source.slice(0, index).split("\n").length;
    const ignored = [lines[line - 1], lines[line - 2]].some((value) =>
      value?.includes("motion-audit-ignore"),
    );
    if (!ignored && !found.some((f) => f.rule === rule && f.line === line)) {
      found.push({ rule, line });
    }
  };
  const each = (pattern, rule) => {
    for (const match of source.matchAll(pattern)) add(rule, match.index);
  };

  // CSS declarations, in stylesheets and in <style> blocks.
  const isStyle = STYLE.has(extension);
  let css = source;
  if (!isStyle) {
    css = blank(source);
    for (const match of source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
      css =
        css.slice(0, match.index) +
        match[0] +
        css.slice(match.index + match[0].length);
    }
  }

  let motion = false;
  for (const match of css.matchAll(
    /(?<![\w-])(transition|animation)(-[a-z-]+)?\s*:\s*([^;}]+)/g,
  )) {
    const [, kind, suffix = "", value] = match;
    if (/^\s*(none|initial|inherit|unset|0s?)\b/.test(value)) continue;
    motion = true;
    const names = suffix === "" || suffix === "-property";
    if (kind === "transition" && names) {
      // Drop var(…) and timing functions, whose names can look like properties.
      const plain = value.replace(/[\w-]+\((?:[^()]|\([^()]*\))*\)/g, "");
      if (
        /(?<![\w-])all(?![\w-])/.test(plain) ||
        (suffix === "" &&
          !/var\(/.test(value) &&
          plain.split(",").some((part) => {
            const tokens = part.trim().split(/\s+/).filter(Boolean);
            return (
              tokens.length === 0 ||
              tokens.every((token) =>
                /^-?(?:\d*\.)?\d+(?:ms|s)$|^(?:ease(?:-in|-out|-in-out)?|linear|step-start|step-end|normal|allow-discrete)$/.test(
                  token,
                ),
              )
            );
          }))
      ) {
        add("transition-all", match.index);
      }
      if (LAYOUT.test(plain)) add("layout-animation", match.index);
    }
    if (kind === "animation" && /\binfinite\b/.test(value)) {
      add("infinite-animation", match.index);
    }
    if (kind === "transition" && (suffix === "" || suffix === "-duration")) {
      // The first time in each comma-separated part is the duration.
      for (const part of value.split(/,(?![^(]*\))/)) {
        const time = part.match(/(?<![\w.-])(\d*\.?\d+)(ms|s)\b/);
        if (time && time[1] * (time[2] === "s" ? 1000 : 1) > 500) {
          add("slow-transition", match.index);
        }
      }
    }
  }
  for (const block of keyframes(css)) {
    motion = true;
    for (const match of block.body.matchAll(/([\w-]+)\s*:/g)) {
      if (new RegExp(`^${LAYOUT.source}$`).test(match[1])) {
        add("layout-animation", block.start + match.index);
      }
    }
    for (const match of block.body.matchAll(
      /(?:from|(?<!\d)0%)\s*\{[^}]*?scale(?:3d)?(?:\(|\s*:)\s*0(?![.\d])/g,
    )) {
      add("scale-from-zero", block.start + match.index);
    }
  }
  for (const match of css.matchAll(/(?<![\w-])will-change\s*:\s*([^;}]+)/g)) {
    if (
      !/^(?:auto|initial|inherit|unset|revert(?:-layer)?)(?:\s*!important)?$/i.test(
        match[1].trim(),
      )
    ) {
      add("permanent-will-change", match.index);
    }
  }
  // Conservative same-selector check, not a full CSS cascade simulation.
  const blocks = [];
  let boundary = 0;
  let opening = null;
  for (const brace of css.matchAll(/[{}]/g)) {
    if (brace[0] === "{") {
      opening = {
        selectors: css.slice(boundary, brace.index),
        offset: brace.index + 1,
      };
    } else if (opening) {
      blocks.push({
        ...opening,
        declarations: css.slice(opening.offset, brace.index),
      });
      opening = null;
    }
    boundary = brace.index + 1;
  }
  const selectorKey = (selector) =>
    selector.replace(/:focus(?:-visible)?\b/g, "").trim();
  const replacements = new Set();
  for (const { selectors, declarations } of blocks) {
    const outline = /(?<![\w-])outline\s*:\s*([^;}]+)/
      .exec(declarations)?.[1]
      .trim();
    if (
      !outline ||
      /(?:^|\s)(?:none|0(?:px)?|initial|inherit|unset)(?:\s|$)/i.test(outline)
    )
      continue;
    for (const selector of selectors.split(",")) {
      if (/:focus-visible\b/.test(selector))
        replacements.add(selectorKey(selector));
    }
  }
  for (const { selectors, declarations, offset } of blocks) {
    const removal = /(?<![\w-])outline\s*:\s*(?:none|0(?:px)?)(?![\w.])/.exec(
      declarations,
    );
    if (!removal) continue;
    if (
      selectors
        .split(",")
        .some((selector) => !replacements.has(selectorKey(selector)))
    ) {
      add("focus-outline-removed", offset + removal.index);
    }
  }

  if (!isStyle) {
    each(/(?<![\w-])transition-all(?![\w-])/g, "transition-all");
    each(
      /(?<![\w-])animate-(?:spin|ping|pulse|bounce)(?![\w-])/g,
      "infinite-animation",
    );
    each(/repeat:\s*Infinity|iterations:\s*Infinity/g, "infinite-animation");
    each(/initial=\{\{[^}]*\bscale:\s*0\s*[,}]/g, "scale-from-zero");
    each(
      /<meta[^>]*viewport[^>]*(?:user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*1(?:\.0+)?(?![.\d]))[^>]*>/gi,
      "zoom-blocked",
    );
    for (const match of source.matchAll(
      /(?<![\w:-])(?:focus:)?outline-none(?![\w-])/g,
    )) {
      const start = source.lastIndexOf("<", match.index);
      const end = source.indexOf(">", match.index);
      const local = start >= 0 && end >= 0 ? source.slice(start, end) : "";
      if (
        !/focus-visible:(?:outline(?:-[\w-]+)?|ring(?:-[\w-]+)?)(?![\w-])/.test(
          local,
        ) ||
        /focus-visible:outline-none\b/.test(local)
      )
        add("focus-outline-removed", match.index);
    }
    motion ||=
      /<motion\.|<m\.|\.animate\(|(?<![\w-])(?:transition-(?:all|transform|\[)|animate-[a-z[])/.test(
        source,
      );
  }
  return { found, motion, reduced: REDUCED.test(source) };
}

function* walk(path) {
  const stats = statSync(path);
  if (stats.isFile()) {
    yield path;
    return;
  }
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || SKIP.has(entry.name)) continue;
    const child = join(path, entry.name);
    if (entry.isDirectory()) yield* walk(child);
    else if (entry.isFile()) yield child;
  }
}

export function scan(paths) {
  const findings = [];
  let files = 0;
  let firstMotion = null;
  let reduced = false;
  for (const file of new Set(paths.flatMap((path) => [...walk(path)]))) {
    const extension = extname(file).toLowerCase();
    if (!STYLE.has(extension) && !MARKUP.has(extension)) continue;
    if (/\.min\.(?:css|js)$/.test(file)) continue;
    files += 1;
    const name = relative(process.cwd(), file) || file;
    const result = scanText(readFileSync(file, "utf8"), extension);
    findings.push(...result.found.map((item) => ({ file: name, ...item })));
    if (result.motion) firstMotion ??= name;
    reduced ||= result.reduced;
  }
  if (firstMotion && !reduced) {
    findings.push({
      file: firstMotion,
      line: 1,
      rule: "missing-reduced-motion",
    });
  }
  const order = Object.keys(RULES);
  findings.sort(
    (a, b) =>
      order.indexOf(a.rule) - order.indexOf(b.rule) ||
      a.file.localeCompare(b.file) ||
      a.line - b.line,
  );
  return {
    files,
    findings: findings.map((item) => ({
      ...item,
      severity: RULES[item.rule][0],
      message: RULES[item.rule][1],
    })),
  };
}

function main(args) {
  const flags = args.filter((arg) => arg.startsWith("--"));
  const paths = args.filter((arg) => !arg.startsWith("--"));
  const unknown = flags.find((flag) => !["--json", "--strict"].includes(flag));
  if (unknown) {
    console.error(
      `Unknown option ${unknown}. Usage: motion-audit.mjs [paths…] [--json] [--strict]`,
    );
    return 2;
  }
  let result;
  try {
    result = scan(paths.length ? paths : ["."]);
  } catch (error) {
    console.error(`Could not scan: ${error.message}`);
    return 2;
  }
  const { files, findings } = result;
  if (flags.includes("--json")) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    let rule = "";
    for (const item of findings) {
      if (item.rule !== rule) {
        rule = item.rule;
        console.log(`\n${rule} (${item.severity}): ${item.message}`);
      }
      console.log(`  ${item.file}:${item.line}`);
    }
    console.log(
      `\nScanned ${files} files, ${findings.length} to review. Read the code before changing it.`,
    );
  }
  return flags.includes("--strict") && findings.length ? 1 : 0;
}

if (
  process.argv[1] &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  process.exitCode = main(process.argv.slice(2));
}
