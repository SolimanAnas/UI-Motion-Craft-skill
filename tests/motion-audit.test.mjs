import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  scan,
  scanText,
} from "../skills/ui-motion-craft/scripts/motion-audit.mjs";

const rules = (text, extension = ".css") =>
  scanText(text, extension).found.map((item) => item.rule);

test("flags risky transitions", () => {
  assert.deepEqual(rules("a { transition: all 200ms; }"), ["transition-all"]);
  assert.deepEqual(rules("a { transition: width 200ms; }"), [
    "layout-animation",
  ]);
  assert.deepEqual(rules("a { transition: opacity 0.8s; }"), [
    "slow-transition",
  ]);
});

test("accepts safe transitions", () => {
  assert.deepEqual(
    rules("a { transition: transform var(--all) ease, opacity 150ms 900ms; }"),
    [],
  );
  assert.deepEqual(rules("a { transition: none; width: 10px; }"), []);
  assert.deepEqual(rules("a { transition: border-left-color 100ms; }"), []);
});

test("reads keyframes and reports the right line", () => {
  const css =
    "/* note\n */\n@keyframes grow {\n  from { transform: scale(0); }\n  to { height: 4px; }\n}";
  assert.deepEqual(
    scanText(css, ".css").found.map(({ rule, line }) => [rule, line]),
    [
      ["layout-animation", 5],
      ["scale-from-zero", 4],
    ],
  );
  assert.deepEqual(
    rules("@keyframes a { from { transform: scale(0.9); } }"),
    [],
  );
});

test("checks focus outlines and zoom", () => {
  assert.deepEqual(rules("a:focus { outline: none; }"), [
    "focus-outline-removed",
  ]);
  assert.deepEqual(
    rules("a { outline: none; } a:focus-visible { outline: 2px solid; }"),
    [],
  );
  const viewport = (value) =>
    `<meta name="viewport" content="width=device-width, ${value}">`;
  assert.deepEqual(rules(viewport("user-scalable=no"), ".html"), [
    "zoom-blocked",
  ]);
  assert.deepEqual(rules(viewport("maximum-scale=10"), ".html"), []);
});

test("understands components and utility classes", () => {
  assert.deepEqual(
    rules('<b className="transition-all animate-pulse" />', ".tsx"),
    ["transition-all", "infinite-animation"],
  );
  assert.deepEqual(
    rules("<motion.div transition={{ duration: 0.2 }} />", ".tsx"),
    [],
  );
  assert.deepEqual(
    rules("<p>hi</p>\n<style>a { transition: all 1ms; }</style>", ".vue"),
    ["transition-all"],
  );
});

test("honors ignore comments", () => {
  assert.deepEqual(
    rules("/* motion-audit-ignore */\na { transition: all 1ms; }"),
    [],
  );
});

test("reports missing reduced motion once per project", () => {
  const folder = mkdtempSync(join(tmpdir(), "motion-audit-"));
  try {
    writeFileSync(join(folder, "a.css"), "a { transition: opacity 100ms; }");
    writeFileSync(join(folder, "b.css"), "b { transition: opacity 100ms; }");
    assert.deepEqual(
      scan([folder]).findings.map((item) => item.rule),
      ["missing-reduced-motion"],
    );
    writeFileSync(
      join(folder, "c.css"),
      "@media (prefers-reduced-motion: reduce) { a { transition: none; } }",
    );
    assert.deepEqual(scan([folder]).findings, []);
  } finally {
    rmSync(folder, { recursive: true });
  }
});

test("the bundled recipes pass their own audit", () => {
  assert.deepEqual(scan(["skills/ui-motion-craft/assets"]).findings, []);
});

test("flags shorthand with implicit all, including timing functions", () => {
  assert.deepEqual(rules(".x { transition: 200ms ease; }"), ["transition-all"]);
  assert.deepEqual(
    rules(".x { transition: opacity 100ms, 200ms cubic-bezier(.2,.7,.2,1); }"),
    ["transition-all"],
  );
  assert.deepEqual(rules(".x { transition: opacity 100ms; }"), []);
});

test("will-change auto is not a performance finding", () => {
  assert.deepEqual(rules(".x { will-change: auto; }"), []);
  assert.deepEqual(rules(".x { will-change: auto !important; }"), []);
  assert.deepEqual(rules(".x { will-change: transform; }"), [
    "permanent-will-change",
  ]);
});

test("unrelated focus styles do not hide missing indicators", () => {
  assert.deepEqual(
    rules(".x { outline: none; } .y:focus-visible { outline: 2px solid; }"),
    ["focus-outline-removed"],
  );
  assert.deepEqual(
    rules(
      ".x:focus { outline: none; } .x:focus-visible { outline: 2px solid; }",
    ),
    [],
  );
  assert.deepEqual(
    rules(".x { outline: none; } .x:focus-visible { outline: none; }"),
    ["focus-outline-removed"],
  );
  assert.deepEqual(
    rules(
      '<button class="outline-none">A</button><button class="focus-visible:ring">B</button>',
      ".html",
    ),
    ["focus-outline-removed"],
  );
  assert.deepEqual(
    rules(
      '<button class="outline-none focus-visible:ring">A</button>',
      ".html",
    ),
    [],
  );
});
