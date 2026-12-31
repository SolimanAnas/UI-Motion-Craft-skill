# UI Motion Craft

<p align="center">
  <img src="site/readme-hero.svg" alt="UI Motion Craft — motion with purpose. An illustrated toggle shows the path from one state to the next." width="100%">
</p>

**Give your coding agent the judgment and tools to build polished, accessible interfaces.**

An open [Agent Skills](https://agentskills.io) package for **any compatible coding agent**, not a framework or a single-vendor plugin. Improve the app you already have, with the stack you already use.

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1b5fa8" alt="MIT license"></a>
  <a href="skills/ui-motion-craft/references/patterns-core.md"><img src="https://img.shields.io/badge/patterns-41-14213d" alt="41 motion patterns"></a>
  <a href="https://github.com/SolimanAnas/UI-Motion-Craft-skill/actions/workflows/ci.yml"><img src="https://github.com/SolimanAnas/UI-Motion-Craft-skill/actions/workflows/ci.yml/badge.svg?branch=main" alt="Continuous integration status"></a>
</p>

[**Quick start**](#quick-start) · [Explore patterns](#explore-the-41-patterns) · [Try the demo](#try-the-demo) · [Audit your project](#audit-your-project)

## Quick start

Run once from your project directory. Select your coding agent when prompted.

```sh
npx skills add SolimanAnas/UI-Motion-Craft-skill
```

The [skills CLI](https://github.com/vercel-labs/skills) installs the same skill package for your selected agent. No runtime dependencies are added to your app.

### Works across the agent ecosystem

- **Codex · Cursor · Claude Code**
- **Antigravity · Gemini CLI · GitHub Copilot**
- **OpenCode · Windsurf · Cline · Roo Code**
- And [other supported agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

Use the interactive command above for any supported agent, or target just one:

```sh
npx skills add SolimanAnas/UI-Motion-Craft-skill -a codex
```

Replace `codex` with your agent's [CLI identifier](https://github.com/vercel-labs/skills/blob/main/docs/agents.md), such as `cursor`, `antigravity`, `gemini-cli`, `github-copilot`, `opencode`, or `claude-code`. The CLI currently requires Node.js 22.20 or later. See its documentation for the latest requirements.

To install this skill for every agent supported by the CLI:

```sh
npx skills add SolimanAnas/UI-Motion-Craft-skill --agent '*' --skill ui-motion-craft
```

<details>
<summary><strong>More installation options</strong></summary>

**Install globally:** append `-g` to the Quick start command for user-wide installation.

**Install manually:** clone the repository and copy the entire [`skills/ui-motion-craft`](skills/ui-motion-craft) folder to your agent's documented skills directory. Common locations include `.agents/skills/` for project skills and `~/.agents/skills/` for user skills; some agents use their own directories. Consult the [agent directory list](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).

**For Claude Code plugin users:** an optional marketplace installation is also available:

```text
/plugin marketplace add SolimanAnas/UI-Motion-Craft-skill
/plugin install ui-motion-craft@ui-motion-craft
```

Always install the whole skill folder, not only `SKILL.md`. Its references, recipes and scanner are part of the skill.

</details>

### Give your agent a task

> Use UI Motion Craft to improve this screen. Keep the existing design system and behavior. Show meaningful feedback, make animations interruptible, respect reduced motion, and test the result at mobile and desktop sizes.

You can also ask for a read-only audit, a concept first, or a release-readiness check. The skill chooses the appropriate workflow.

---

## What you get

### 41 motion patterns

A practical library of micro-interactions with purpose, implementation guidance and pass/fail checks. From selection indicators to loading states and gesture feedback.

### 10 core recipes

Copy-ready, dependency-free CSS and JavaScript recipes for the most useful interactions. Start from working code, then adapt it to your existing design system.

### 1 read-only scanner

Find risky transitions, layout animations, permanent `will-change`, infinite motion, blocked zoom and missing focus or reduced-motion safeguards. Review findings before changing code.

### A quality gate for every change

Test real state, cancellation, keyboard input, RTL, mobile layout, reduced motion, performance and accessibility. Preserve the app's routes, data and behavior.

**Framework guidance:** vanilla CSS/JavaScript, React, Motion, Vue, Svelte, Tailwind CSS, View Transitions, PWA and Capacitor. Public pages also get guidance on SEO and Core Web Vitals.

---

## Try the demo

Explore the ten core interactions with normal or slow motion and an RTL switch. Run the interactive demo locally:

```sh
git clone https://github.com/SolimanAnas/UI-Motion-Craft-skill.git
cd UI-Motion-Craft-skill
npx serve .
```

Open the local URL printed by the server.

<details>
<summary><strong>Play the animated preview</strong> (six example interactions)</summary>

![Animated examples of a toggle, gliding selection, skeleton handoff, progress button, velocity tilt and liquid heart](site/patterns.gif)

The preview runs at half speed. Open the interactive demo for user-controlled motion.

</details>

## Explore the 41 patterns

Choose the interaction that solves your problem, not the one that looks most impressive. Each pattern includes its intended use, implementation guidance and a verification gate.

### Core patterns · 01–10

- **State:** toggle squash, gliding selection pill, liquid heart.
- **Feedback:** skeleton handoff, button-to-progress, hold to confirm.
- **Navigation:** origin-aware menu, expanding search.
- **Pointer motion:** magnetic button, velocity tilt.

[Read all core patterns](skills/ui-motion-craft/references/patterns-core.md) · [CSS recipes](skills/ui-motion-craft/assets/motion-craft.css) · [JavaScript recipes](skills/ui-motion-craft/assets/motion-craft.js)

<details>
<summary><strong>Extended patterns · 11–41</strong></summary>

- **State and selection:** icon morph, active glow, checkbox tick, star rating, number pop-in.
- **Loading and results:** success check, thinking shimmer, toast, copy feedback, upload ring.
- **Navigation and layers:** fluid menu, bottom sheet, accordion, staged modal.
- **Forms:** text swap, error nudge, clear dissolve, password strength, floating label.
- **Gestures and continuity:** card stack, swipe actions, pull-to-refresh, fly-to-destination, shared element, elastic edge.
- **Showcase:** card tilt, hover lift, content reveal, arrow nudge, masked reveal, celebration burst.

[Read all extended patterns](skills/ui-motion-craft/references/patterns-extended.md).

</details>

## Audit your project

The scanner works with or without a coding agent. It reads local files only and needs Node.js 18 or later. From the cloned repository:

```sh
node skills/ui-motion-craft/scripts/motion-audit.mjs path/to/src
```

- `--json` returns machine-readable findings.
- `--strict` exits with an error when a finding is present, suitable for CI.

Example output:

```text
transition-all (medium): Name the properties.
  src/app.css:2
```

> [!NOTE]
> Scanner results are review leads, not verdicts. The heuristic does not resolve the full CSS cascade or prove real-device accessibility or performance. Use a `motion-audit-ignore` comment on or above a deliberately accepted line.

## Inside the skill

One compact entry file loads detailed references only when needed.

- [SKILL.md](skills/ui-motion-craft/SKILL.md) — the agent workflow, pattern selection and verification rules.
- [Motion system](skills/ui-motion-craft/references/motion-system.md) — timing, easing, FLIP and performance.
- [Design audit](skills/ui-motion-craft/references/design-audit.md) — hierarchy, usability and accessibility.
- [Platform recipes](skills/ui-motion-craft/references/platform-recipes.md) — framework and platform guidance.
- [Public-page guidance](skills/ui-motion-craft/references/search-and-loading.md) — SEO and loading safeguards.
- [Release verification](skills/ui-motion-craft/references/verification.md) — test checklist and honest reporting.
- [Source notes](skills/ui-motion-craft/references/sources.md) — references and inspiration.

<details>
<summary><strong>Questions and troubleshooting</strong></summary>

**Will it redesign my product?** No, unless requested. It respects existing identity, routes, data and functionality.

**Does it support Arabic and RTL?** Yes. The guidance uses real element bounds or logical properties, with checks for long translated labels.

**Can I use recipes without an agent?** Yes. Copy the relevant [CSS](skills/ui-motion-craft/assets/motion-craft.css) and [JavaScript](skills/ui-motion-craft/assets/motion-craft.js) and adapt them to your project.

**Is every environment tested?** The scanner and recipe regressions run on Node.js 22 and 24 in CI. Browser, assistive technology and physical-device verification remain necessary for the app you ship.

</details>

## Contribute

Report a problem or suggest a pattern in [Issues](https://github.com/SolimanAnas/UI-Motion-Craft-skill/issues).

```sh
npm test
npx prettier@3.9.6 --check .
```

[MIT license](LICENSE) · Free to use, modify and share, including in commercial projects, with the license notice retained.

<p align="center"><strong>Build motion people can understand, use, and trust.</strong></p>
