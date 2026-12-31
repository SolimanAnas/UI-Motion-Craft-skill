---
name: ui-motion-craft
description: Design, build, fix, and audit UI motion, micro-interactions, and interface polish for web apps, PWAs, Capacitor apps, dashboards, landing pages, and game menus. Use it whenever the user wants an interface to feel smoother, more premium, more responsive, or less generic or AI-generated, even if they never say "animation". Covers toggles, tabs, menus, modals, bottom sheets, toasts, skeletons and loading states, progress buttons, hover and press feedback, drag and swipe gestures, page transitions, scroll reveals, janky or slow animations, prefers-reduced-motion, RTL and Arabic layouts, UI/UX audits, and landing-page motion that must not hurt SEO or Core Web Vitals. Works with plain CSS and JavaScript, React, Motion (Framer Motion), Vue, Svelte, and Tailwind. Not for backend work, gameplay physics, or video and After Effects animation.
license: MIT
---

# UI Motion Craft

Make the interface feel intentional, responsive, and physically coherent. Motion earns its place when it shows **what changed, where it came from, or what happens next**. If you cannot say which of those an effect does, leave it out.

## 1. Pick the mode

| The user asks to…                       | Mode        | Deliver                                                                     |
| --------------------------------------- | ----------- | --------------------------------------------------------------------------- |
| Review, audit, critique, "what's wrong" | **Audit**   | Findings with evidence. No code changes.                                    |
| Explore, mock up, propose               | **Concept** | A preview or storyboard with real brand and content. Label it as a concept. |
| Improve, polish, add, fix               | **Refine**  | Working changes in the existing app, limited to the surface they named.     |
| Check ship-readiness                    | **Release** | The gate in `references/verification.md`, with unknowns listed separately.  |

When the request is broad ("make it feel premium"), use Refine: choose the three changes with the most impact on the main user journey, say why in a line each, and build them. Three finished interactions beat fifteen scattered ones.

## 2. Look before you animate

1. Find the existing components, tokens, breakpoints, and any motion library. Use them. Do not add a framework, dependency, or new visual style to get motion.
2. Follow the user's journey through the screen. Note what feels abrupt, ambiguous, or slow.
3. Run the bundled scanner, which needs Node 18 or later. Resolve the path from this skill's folder:

   ```sh
   node scripts/motion-audit.mjs path/to/src
   ```

   It finds `transition: all`, animated layout properties, missing reduced-motion support, removed focus outlines, blocked zoom, and similar. Its results are leads: read the code before reporting or changing anything.

4. Fix what is broken before adding anything new. Removing a bad animation is often the best improvement.

## 3. Decide whether it should move

- **Used constantly** (typing, shortcuts, table rows, game input): no motion, or a press response under 120 ms.
- **Used often** (tabs, toggles, menus): short, 120–220 ms.
- **Used sometimes** (dialogs, sheets, card to detail): 200–300 ms, showing where it came from.
- **Rare and earned** (goal reached, first export): one brief, finite celebration.

For each effect you keep, settle six things: trigger, start state, end state, purpose, what happens when interrupted, and what happens under reduced motion.

## 4. Choose a pattern

Use this as a menu, never as a checklist. Then read the entry for your pattern: 01–10 in `references/patterns-core.md`, 11–41 in `references/patterns-extended.md`.

| The interface needs…            | Patterns                                                                                                                         |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Clear on/off or selected state  | 01 toggle squash, 04 gliding pill, 16 icon morph, 24 active glow, 27 checkbox tick, 30 star rating                               |
| Honest loading and results      | 05 skeleton handoff, 06 button-to-progress, 17 success check, 23 thinking shimmer, 25 toast, 32 copy feedback, 34 upload ring    |
| Menus and layers with an origin | 07 origin-aware menu, 08 search expand, 15 fluid menu, 33 bottom sheet, 35 accordion, 41 staged modal                            |
| Better forms                    | 13 text swap, 20 error nudge, 21 clear dissolve, 31 password strength, 36 floating label                                         |
| Gestures and spatial continuity | 09 velocity tilt, 19 card stack, 28 swipe actions, 29 pull-to-refresh, 37 fly to destination, 38 shared element, 39 elastic edge |
| Protection from accidents       | 02 hold to confirm                                                                                                               |
| A moment of delight             | 10 liquid heart, 12 number pop-in, 14 celebration burst                                                                          |
| Showcase and marketing          | 03 magnetic button, 11 card tilt, 18 hover lift, 22 content reveal, 26 arrow nudge, 40 masked reveal                             |

## 5. Build it

Start from the tested recipes in `assets/motion-craft.css` and `assets/motion-craft.js`. They cover patterns 01–10 with interruption, keyboard, RTL, and reduced-motion handling. Copy only what you need, rename it to fit the project, and port it to the project's framework.

These rules prevent the most common failures:

- **State first, motion second.** Update the real value, ARIA state, and focus immediately. The animation follows and never decides whether something succeeded.
- **Report only what is true.** No invented percentages, no success before the operation succeeds, no artificial delays.
- **Animate `transform` and `opacity`,** and list the properties by name. Keep hit areas still by animating a decorative child.
- **Expect interruption.** Rapid taps, closing halfway through opening, and leaving the page must all end in the correct state.
- **Support reduced motion in CSS and JavaScript.** Keep the feedback and remove the travel.
- **Give every gesture a visible alternative** that works by keyboard: hold, swipe, drag, and pull.
- **Measure for direction.** Use logical properties or real element bounds, so RTL and long Arabic labels work.
- **Preserve behavior.** Routes, data, permissions, and business rules stay as they were. So does the brand, unless the user asks to change it.

Read these when they apply:

| Situation                                                      | Read                               |
| -------------------------------------------------------------- | ---------------------------------- |
| Writing motion code, tokens, easing, FLIP, or fixing jank      | `references/motion-system.md`      |
| React, Vue, Svelte, Tailwind, View Transitions, PWA, Capacitor | `references/platform-recipes.md`   |
| Visual design, UX polish, "looks AI-generated", or an audit    | `references/design-audit.md`       |
| A public page, SEO, or Core Web Vitals                         | `references/search-and-loading.md` |
| Before reporting an implementation as finished                 | `references/verification.md`       |
| The user asks where the guidance comes from                    | `references/sources.md`            |

## 6. Prove it works

Run it; reading the code is not enough. At minimum:

1. Trigger it normally, then rapidly, then interrupt it halfway. Check the final state and that the action fired once.
2. Repeat with the keyboard only, then with reduced motion on.
3. Look at it at 320 px, 390 px, and desktop width, and in RTL if the product supports it.
4. Run the project's lint, type check, tests, and build.

If you had no browser or device, say so. Never describe something as tested when it was only written.

## 7. Report

For **Refine**, keep it short:

```markdown
**Changed**

- [Control or screen]: [what it does now] — [why it helps]. `path/to/file:line`

**Checked:** [what you ran and the result]
**Not checked:** [devices, browsers, or states you could not test]
```

For **Audit**, order by user impact: lost work and blocked access first, then broken function, then visual quality, then optional polish.

```markdown
| Result | Where | What happens to the user | Smallest fix |
| ------ | ----- | ------------------------ | ------------ |
```

Use PASS, FAIL, NOT VERIFIED, or N/A for the result. End with the three fixes to do first.
