# UI Motion Craft: UI animation skill for AI coding agents

[![MIT license](https://img.shields.io/badge/license-MIT-1b5fa8)](LICENSE)
[![Works with Agent Skills](https://img.shields.io/badge/works%20with-Agent%20Skills-14213d)](https://agentskills.io)

UI Motion Craft teaches Claude Code, Codex, Cursor, and other coding agents to design, build, and audit accessible UI animation and micro-interactions. It works inside your existing app, with the stack you already use.

![Six patterns running: a toggle, a sliding selection pill, a skeleton that turns into content, a button that shows export progress, a slider whose value leans as it moves, and a heart that fills](site/patterns.gif)

_Six of the ten core patterns, slowed to half speed._

[Install](#install) | [Use it](#use-it) | [What you get](#what-you-get) | [The 41 patterns](#the-41-patterns) | [Scan a project](#scan-a-project) | [Questions](#questions)

## Install

```sh
npx skills add SolimanAnas/UI-Motion-Craft-skill
```

The [skills CLI](https://github.com/vercel-labs/skills) finds your coding agent and puts the skill in the right place.

<details>
<summary>Install as a Claude Code plugin</summary>

```text
/plugin marketplace add SolimanAnas/UI-Motion-Craft-skill
/plugin install ui-motion-craft@ui-motion-craft
```

</details>

<details>
<summary>Install by hand</summary>

Copy the whole [`skills/ui-motion-craft`](skills/ui-motion-craft) folder into your agent's skills folder. For Claude Code:

```sh
git clone https://github.com/SolimanAnas/UI-Motion-Craft-skill.git
mkdir -p ~/.claude/skills
cp -r UI-Motion-Craft-skill/skills/ui-motion-craft ~/.claude/skills/
```

Copy the folder and not only `SKILL.md`, because the guide links to the files beside it.

</details>

## Use it

Describe the problem in your own words. You do not need to name a pattern.

| You want to…           | Try asking                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------- |
| Polish a screen        | "The settings screen feels flat. Polish it without changing how it works."            |
| Get a review           | "Audit the mobile dashboard and tell me the three fixes that matter most."            |
| Fix slow animation     | "This menu animation is janky on my phone. Find out why and fix it."                  |
| Improve a landing page | "Add some life to the landing page, but keep it fast and readable by search engines." |
| Explore an idea        | "Show me a concept for the upload flow before you change any code."                   |

An audit changes nothing in your code. For everything else, the agent stays on the screen you named and tells you what it tested and what it could not.

## What you get

- **Judgment about when to animate.** Frequent actions stay instant. Motion has to show what changed, where it came from, or what happens next.
- **Working code to start from.** The ten core patterns come as plain CSS and JavaScript with no dependencies. They handle interruption, keyboards, right-to-left layouts, and reduced motion.
- **A scanner for existing problems.** It finds `transition: all`, animated layout properties, missing reduced-motion support, removed focus outlines, and blocked zoom.
- **Protection for SEO and Core Web Vitals.** Public pages keep their content visible, stable, and quick to load.
- **Guidance for your stack.** React, Motion (Framer Motion), Vue, Svelte, Tailwind CSS, View Transitions, PWAs, and Capacitor.

## The 41 patterns

Every pattern has rules for building it and a check it must pass.

| Purpose                 | Patterns                                                                                                    |
| ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| State and selection     | Toggle squash, gliding pill, icon morph, active glow, checkbox tick, star rating                            |
| Loading and results     | Skeleton handoff, button-to-progress, success check, thinking shimmer, toast, copy feedback, upload ring    |
| Menus and layers        | Origin-aware menu, search expand, fluid menu, bottom sheet, accordion, staged modal                         |
| Forms                   | Text swap, error nudge, clear dissolve, password strength, floating label                                   |
| Gestures and continuity | Velocity tilt, card stack, swipe actions, pull-to-refresh, fly to destination, shared element, elastic edge |
| Preventing accidents    | Hold to confirm                                                                                             |
| Moments of delight      | Liquid heart, number pop-in, celebration burst                                                              |
| Showcase and marketing  | Magnetic button, card tilt, hover lift, content reveal, arrow nudge, masked reveal                          |

Read the details in [core patterns](skills/ui-motion-craft/references/patterns-core.md) and [extended patterns](skills/ui-motion-craft/references/patterns-extended.md).

To try all ten core patterns yourself, run the demo page from a clone of this repository. It has a slow-motion control and a right-to-left switch.

```sh
npx serve .
```

## Scan a project

The scanner also works without an agent. It needs Node 18 or later, only reads local files, and sends nothing anywhere.

```sh
node skills/ui-motion-craft/scripts/motion-audit.mjs path/to/src
```

```text
missing-reduced-motion (high): Motion is used, but nothing in the scanned files handles prefers-reduced-motion.
  src/app.css:1

focus-outline-removed (high): The outline is removed and this file has no :focus-visible replacement.
  src/app.css:8

transition-all (medium): Name the properties. This also animates layout and unintended changes.
  src/app.css:2
```

| Option     | Effect                                                  |
| ---------- | ------------------------------------------------------- |
| `--json`   | Prints machine-readable results                         |
| `--strict` | Exits with an error if anything is found, for use in CI |

Results are leads to review, not verdicts. The scanner is heuristic; it does not evaluate the full CSS cascade or device behavior. To skip a line, put `motion-audit-ignore` in a comment on it or just above it.

## How it is organized

The agent reads one short guide first and opens a reference only when the task needs it.

```text
skills/ui-motion-craft/
├── SKILL.md                     The guide: when to animate, which pattern, how to check it
├── references/
│   ├── patterns-core.md         Patterns 01–10
│   ├── patterns-extended.md     Patterns 11–41
│   ├── motion-system.md         Timing, easing, reduced motion, FLIP, performance
│   ├── platform-recipes.md      Framework and platform recipes
│   ├── design-audit.md          Visual design, usability, and accessibility review
│   ├── search-and-loading.md    SEO and loading rules for public pages
│   ├── verification.md          Testing steps and release checklist
│   └── sources.md               Where the guidance comes from
├── assets/                      CSS and JavaScript recipes
└── scripts/                     The motion scanner
```

## Questions

**Does it add a dependency to my app?** No. The recipes are plain CSS and JavaScript, and the skill tells the agent to use the animation library you already have.

**Will it redesign my product?** Not unless you ask. The skill tells the agent to keep your brand, routes, data, and behavior.

**Does it support Arabic and other right-to-left languages?** Yes. Directional patterns measure real positions or use logical properties, and the checks include long Arabic labels.

**Can I use the recipes without an agent?** Yes. Copy what you need from [`motion-craft.css`](skills/ui-motion-craft/assets/motion-craft.css) and [`motion-craft.js`](skills/ui-motion-craft/assets/motion-craft.js).

## Contribute

[Open an issue](https://github.com/SolimanAnas/UI-Motion-Craft-skill/issues) to report a problem or suggest a pattern. Before you open a pull request, run:

```sh
node --test tests/*.test.mjs
npx prettier@3.9.6 --check .
```

## License

[MIT](LICENSE). You can use, change, and share it, including in commercial projects, as long as you keep the license notice.
