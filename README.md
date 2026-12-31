# UI Motion Craft: UI animation skill for AI coding agents

An agent skill that teaches Claude Code, Codex, Cursor, and other coding agents to design, build, and audit accessible UI animation and micro-interactions. It works in your existing app, with your existing stack.

![A large toggle switch with outlines showing each position of its thumb as it slides](site/social-preview.png)

## Install

With the [skills CLI](https://github.com/vercel-labs/skills), for most coding agents:

```sh
npx skills add SolimanAnas/UI-Motion-Craft-skill
```

As a Claude Code plugin:

```text
/plugin marketplace add SolimanAnas/UI-Motion-Craft-skill
/plugin install ui-motion-craft@ui-motion-craft
```

By hand: copy the whole [`skills/ui-motion-craft`](skills/ui-motion-craft) folder into your agent's skills folder, such as `~/.claude/skills/` for Claude Code. Copy the folder and not only `SKILL.md`, because the guide links to the files beside it.

## Use it

Describe the problem in your own words. You do not need to name a pattern.

- "The settings screen feels flat. Polish it without changing how it works."
- "Audit the mobile dashboard and tell me the three fixes that matter most."
- "This menu animation is janky on my phone. Find out why and fix it."
- "Add some life to the landing page, but keep it fast and readable by search engines."

## What it does

- **Decides whether something should move.** Frequent actions stay instant. Motion has to show what changed, where it came from, or what happens next.
- **Offers 41 interaction patterns,** including toggles, tabs, menus, bottom sheets, skeletons, progress buttons, toasts, swipe actions, and shared elements. Each comes with quality checks.
- **Starts from working code.** The ten core patterns have dependency-free CSS and JavaScript that handles interruption, keyboards, right-to-left layouts, and reduced motion.
- **Finds existing problems.** A read-only scanner flags `transition: all`, animated layout properties, missing reduced-motion support, removed focus outlines, and blocked zoom.
- **Protects SEO and Core Web Vitals.** Public pages keep their content visible, stable, and quick to load.
- **Reports honestly.** The agent has to separate what it tested from what it could not.

It includes guidance for React, Motion (Framer Motion), Vue, Svelte, Tailwind CSS, View Transitions, PWAs, and Capacitor.

## Try the patterns

The demo page runs the same recipes the skill gives your agent, with slow motion and a right-to-left switch. From a clone of this repository:

```sh
npx serve .
```

Then open the address it prints.

## Scan a project

You can run the scanner without an agent. It needs Node 18 or later.

```sh
node skills/ui-motion-craft/scripts/motion-audit.mjs path/to/src
```

Add `--json` for machine-readable output, or `--strict` to exit with an error in CI when anything is found. Results are leads to review, not verdicts. To skip a line, put `motion-audit-ignore` in a comment on it or just above it.

## What is in the repository

| Path                                                                               | Contents                                              |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [`SKILL.md`](skills/ui-motion-craft/SKILL.md)                                      | The short guide an agent reads first                  |
| [`patterns-core.md`](skills/ui-motion-craft/references/patterns-core.md)           | Patterns 01–10 in detail                              |
| [`patterns-extended.md`](skills/ui-motion-craft/references/patterns-extended.md)   | Patterns 11–41                                        |
| [`motion-system.md`](skills/ui-motion-craft/references/motion-system.md)           | Timing, easing, reduced motion, FLIP, and performance |
| [`platform-recipes.md`](skills/ui-motion-craft/references/platform-recipes.md)     | Framework and platform recipes                        |
| [`design-audit.md`](skills/ui-motion-craft/references/design-audit.md)             | Visual design, usability, and accessibility review    |
| [`search-and-loading.md`](skills/ui-motion-craft/references/search-and-loading.md) | SEO and loading rules for public pages                |
| [`verification.md`](skills/ui-motion-craft/references/verification.md)             | Testing steps and release checklist                   |
| [`assets`](skills/ui-motion-craft/assets)                                          | CSS and JavaScript recipes                            |
| [`scripts`](skills/ui-motion-craft/scripts)                                        | The motion scanner                                    |

## Questions

**Does it add a dependency to my app?** No. The recipes are plain CSS and JavaScript, and the skill tells the agent to use the animation library you already have.

**Will it redesign my product?** Not unless you ask. It keeps your brand, routes, data, and behavior.

**Does it support Arabic and other right-to-left languages?** Yes. Directional patterns measure real positions or use logical properties, and the checks include long Arabic labels.

**Does the scanner send my code anywhere?** No. It only reads local files and prints results.

## Contribute

[Open an issue](https://github.com/SolimanAnas/UI-Motion-Craft-skill/issues) to report a problem or suggest a pattern. Before a pull request, run:

```sh
node --test tests/*.test.mjs
npx prettier@3 --check .
```
