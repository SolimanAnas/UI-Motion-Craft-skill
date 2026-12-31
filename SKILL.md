---
name: ui-motion-craft
description: Audit and refine existing web, PWA, Capacitor, dashboard, and game-menu interfaces with high-craft UI design, typography, responsive usability, accessible micro-interactions, and purposeful transitions. Use for UI/UX polish, generic AI-looking design cleanup, motion design, premium interaction feedback, or visual quality checks. Preserve the existing product and behavior; not for unrelated backend audits or gameplay physics.
---

# UI Motion Craft — Ultimate UI/UX and Interaction Guide

Make the interface feel intentional, responsive, and physically coherent. Motion should clarify **what changed, where it came from, or what happens next**. It is not ornamental movement attached indiscriminately to every component.

## 1. Choose the requested workflow

- **Audit only:** inspect actual screens and source. Give evidence, severity, and specific recommendations. Do not make changes.
- **Concept:** show a realistic visual preview or a short interaction storyboard with existing brand and content; label illustrative data. Do not present a mockup as a shipped feature.
- **Refine:** implement the approved improvements in the current app, using the most suitable patterns below. Preserve the current visual identity unless the user requests a change.
- **Release-quality pass:** run the final quality gates plus relevant project-specific checks; report unknowns separately. Do not silently expand UI work into database, legal, authentication, billing or production infrastructure changes.

### Inspect before animating

- Find the existing components, state transitions, design tokens, responsive breakpoints, accessibility patterns, and animation utilities. Work in the actual app and its current stack.
- Identify the user journey being improved and the controls that feel abrupt, ambiguous, or flat. Prefer a few high-value interactions over a site-wide animation pass.
- For each proposed effect, specify the trigger, initial state, destination, purpose, reduced-motion behavior, and interruption behavior. Preserve existing feature semantics, storage, routes, permissions, and business rules.
- Preserve the visual identity, typography, theme, layout, and hit areas. Do not introduce a new app, database, framework, animation dependency, or generic visual style merely to achieve motion.
- In visual-only requests, deliver a faithful concept or preview before editing. When implementing, change only the approved surface. Use the existing design system and animation library if one is already appropriate.

## 2. Pattern library: 41 high-craft interactions

These are a menu of techniques, not a checklist to apply everywhere. Pick the pattern that makes the user's action easier to understand. Patterns 01–10 are inspired by the reel; the extended catalog combines public vault ideas with independent implementation guidance. Timing ranges are adjustable interface defaults, not measured properties of the source examples.

### 01 — Toggle squash

**Use:** switches, mute, theme, filters, equipment toggles.

- On press, briefly compress or stretch an inner thumb; on activation slide the thumb to its new state and let it settle with a small recovery.
- Animate the decorative thumb, not the entire switch or its hit region. Track and icon reflect the underlying state immediately.
- Use a native input or accessible switch. Keep its name, checked state, focus, disabled state, and keyboard interaction intact.
- Suggested scale range 0.92–1.08; 100–150 ms press, 180–240 ms settle. Avoid exaggerated bounce.

**Gate:** rapid on/off taps always finish in the latest checked state; reduced motion snaps directly to it.

### 02 — Hold to confirm

**Use:** a deliberate high-impact local action, but only where appropriate to the existing product.

- Display an explicit instruction, e.g. “Hold to reset”. During a continuous press, fill the control or ring from 0 to 100% and make readiness unmistakable.
- Require a complete deliberate gesture and, preferably, release after reaching the threshold. Cancel on early release, pointer cancellation, leaving the allowed region, loss of focus, route departure, or app backgrounding. Do not fire a second click on release.
- Use monotonic elapsed time (e.g. performance.now), pointer capture where suitable, and a single guarded activation. Derive progress from elapsed time; do not count animation frames.
- Provide an equally discoverable normal keyboard/screen-reader confirmation path (ordinary confirmation dialog or explicit Confirm button). Do not require someone to sustain physical pressure.
- A 650–1000 ms threshold is a starting point, not a universal requirement. A hold gesture never substitutes for permissions, explicit confirmation, or backend safety checks.

**Gate:** early release never commits; completed confirmation fires exactly once; reduced motion retains the same confirmation semantics and accessible indication.

### 03 — Magnetic button

**Use:** a primary desktop CTA, small decorative hover feedback.

- A restrained inner surface follows the pointer toward its center by a few pixels, easing back when the pointer leaves. Keep the outer button's hitbox, position, focus outline, and label stable.
- Only enable on a fine pointer with genuine hover. Touch devices get a simple press response; keyboards receive a visible focus state.
- Cap displacement around 4–8 CSS px. Sample pointer changes at most once per animation frame; cache the initial bounds and cancel on leave, blur, scroll/resize, and unmount.
- Avoid on dense lists, precise editing controls, or in-game steering and touch-control zones.

**Gate:** the actual clickable target never moves; repeated pointer activity leaves no permanent animation loop.

### 04 — Gliding selection pill

**Use:** segmented controls, period selectors, tabs, level or difficulty selectors.

- Use one shared highlight behind the selected label that travels from the previous item's bounds to the new one's bounds. Keep the labels stable and readable.
- For equal-width options, translate the highlight with a measured index. For variable widths, use FLIP (first / last / invert / play), an inner transform, or the project's existing shared-layout animation.
- Recalculate on resize, font load, localization, and direction changes. Use logical placement or actual element bounds for RTL; never assume the first tab is physically left.
- Update selected semantics and content immediately, independently of the animation. Cancel or retarget motion when selection changes again.

**Gate:** rapid selection, long Arabic labels, dynamic width, RTL, and keyboard navigation select the correct item with no visual drift.

### 05 — Skeleton-to-content handoff

**Use:** asynchronous cards, dashboards, search results, lists with real latency.

- Reserve the final content geometry from the beginning; placeholder image, title, and text align with their loaded equivalents. This prevents a visible jump.
- Only display a skeleton if loading warrants it; do not force artificial delay. Crossfade the correctly laid-out final content over the skeleton once data is ready, then remove the placeholder.
- Optional soft shimmer is local, finite, and absent in reduced motion or lightweight mode. Do not shimmer entire large pages indefinitely.
- Keep loading, empty, offline, error and retry states distinct. Use aria-busy on the relevant region; placeholders are decorative and hidden from assistive technology.

**Gate:** slow, instant, failed and cancelled requests resolve cleanly; no layout shift or stuck shimmer; stale responses cannot replace newer data.

### 06 — Button-to-progress

**Use:** export, upload, download, save, sync, installation or long-running work.

- Keep the button's overall footprint stable; transform its inner label/surface into a progress track or loading state, then show success or error and return to the normal action.
- If actual progress is available, use real measured values and accessible progress semantics. If unknown, show an honest indeterminate state. Never manufacture 80%, 99%, or success from a timer.
- Prevent duplicate submissions while work is active. If safe cancellation exists, expose it. If failure occurs, leave understandable feedback and a retry path.
- Animation never owns the promise/task lifecycle: success and error are controlled by the actual result. A fast result can skip the visual transition.

**Gate:** double tap, network loss, cancellation, immediate success, and retry are tested; no success on failure.

### 07 — Origin-aware menu

**Use:** overflow menus, context actions, compact popovers.

- Anchor the menu to its trigger and animate as if emerging from that location: a restrained scale (e.g. 0.96 to 1) plus opacity; set the transform origin to the actual nearest corner/edge.
- Determine placement after measuring available space. Flip or shift near viewport edges, notches, fold seams, and RTL. Avoid clipping in scrolling containers; use the app's existing popover, portal or top-layer approach.
- Preserve accessible expanded state, keyboard navigation appropriate to the control, Escape/outside dismissal, and focus restoration. If it is a simple disclosure of links, do not misuse ARIA menu roles.

**Gate:** inspect all screen edges, nested scrolling, landscape, RTL, and closing during opening; focus returns to the invoking control.

### 08 — Search expand

**Use:** a compact search icon that opens an input, filter/search affordance in constrained headers.

- Visually expand from the existing icon/anchor into a stable field. Use a reserved layout region, overlay, or FLIP to avoid pushing unrelated controls around. Prefer a small change over moving the entire page.
- On activation provide immediate input focus and a clear label. Preserve the query, caret, selection, result ordering and IME composition. Do not rebuild the input on each keystroke.
- Escape, explicit close, and mobile Back should close search predictably; clear query only on explicit clear or the product's existing behavior. Cancel stale requests.
- Respect keyboard appearance, safe areas, and the compact/mobile layout.

**Gate:** keyboard, touch, IME, empty/no-result, close/reopen, and long search strings; no content overflow or lost input.

### 09 — Velocity tilt

**Use:** a slider thumb's tooltip, a draggable card or handle, or optional desktop drag feedback.

- Make the decorative tooltip or inner layer lean only slightly in the direction of movement, proportional to smoothed pointer velocity. Return to neutral on stop or release.
- Derive velocity from displacement and elapsed time; clamp spikes and angle (about ±4–8 degrees). Use time-aware smoothing rather than a fixed amount per frame.
- Keep the input value and geometry authoritative. Do not rotate or displace its actual hit area, change drag boundaries, interfere with scrolling, or attach this ornament to a game physics loop.
- Native range input and keyboard arrows remain functional. Disable rotation on reduced motion or constrained devices.

**Gate:** fast direction reversals, drag outside bounds, pointer cancellation, keyboard changes, and release result in a stable final value and neutral visual.

### 10 — Liquid heart

**Use:** favorite, saved item, like, bookmark, collectible or positive moment (only if the existing feature uses that metaphor).

- Animate a small icon from outline to solid using the existing SVG path, fill or clipped reveal; add one soft squash/recovery or restrained local ripple.
- Keep the real saved/liked state and accessible aria-pressed state synchronized. If persistence fails, restore the actual state and show an appropriate error rather than celebrating false success.
- Use one brief accent-colored effect inside a bounded area, not constant particles or a full-screen effect. A reduced-motion variant changes fill immediately.
- When unliking or removing a favorite, use a quiet reversal instead of a celebratory burst.

**Gate:** rapid toggles and rejected persistence end with the correct state; no runaway particles or accessibility noise.

### Extended pattern catalog: 11–41

Use the short recipes as building blocks. The defaults and gates in sections 3–5 apply to every pattern.

| # | Pattern / good fit | Implementation and specific quality gate |
|---|---|---|
| 11 | **3D card tilt** — selected showcase cards | On fine hover, rotate a decorative inner layer by at most a few degrees around its center; modest perspective. For touch use press feedback, not device-orientation sensors by default. Reset on exit, blur or interruption; never move a clickable target. |
| 12 | **Number pop-in** — score, count, milestone | Reserve digit width with tabular numerals; replace the value immediately and animate only a small settle. Do not animate continuously updating timers or every gameplay score tick; announce meaningful updates only. |
| 13 | **Text swap** — changing status or labels | Crossfade or translate a decorative old/new label inside a stable region. Keep the actual accessible name/value current, avoid duplicate announcements, and handle long localized strings. |
| 14 | **Celebration burst** — real achievement | One finite, local effect after confirmed success, with a small particle budget. Dispose of every particle and timer. No false celebrations, flashing, recurring bursts, touch interception or required motion. |
| 15 | **Fluid menu** — a small set of contextual actions | Animate items from their common origin with nested transforms and opacity. Avoid expensive whole-screen gooey filters; choose clear spacing over abstract blobs. All actions must remain individually focusable and usable before/after motion. |
| 16 | **Icon state morph** — open/close, play/pause | Prefer the existing icon paths or two crossfading layers with a stable bounding box. Small scale is enough; avoid animated SVG path surgery unless paths are compatible. Optional local blur only if profiled. Preserve the real label and state. |
| 17 | **Success pulse/check** — completed save | Brief scale-and-fade or draw an existing SVG tick after actual completion. Reuse feedback components; provide a textual success message. Avoid claiming success on optimistic requests that can fail. |
| 18 | **Lift on hover** — avatar or selected item | Translate the decorative surface 2–4 px; maintain the actual target and show equivalent focus/press cues. Do not reveal required information only on hover. |
| 19 | **Card stack/fan** — grouped collection | Expand items from a real stack into their final, readable layout using FLIP. Bound the count; avoid overlapping text and preserve keyboard order. A static list is the small-screen and reduced-motion fallback. |
| 20 | **Error nudge** — invalid field | Prefer inline error text and focus on the invalid field; optionally add one tiny horizontal nudge, not a long shake. Keep input value, caret and error message. Do not shake the entire page or replay on each keystroke. |
| 21 | **Clear dissolve** — clear search/filter | Clear state on the real action; optionally fade a decorative old value away. Keep the input mounted, caret and focus stable, and restore the default result set predictably. |
| 22 | **Content reveal** — intentional first entry | Move an inner headline/media layer a short distance with a fade, once when first shown. Start from visible content if animation support is missing; never withhold critical instructions or repeat on scroll. |
| 23 | **Thinking shimmer** — real pending work | Keep a readable status label and optionally a local sweep on a separate decorative layer. Stop on resolution/cancellation/backgrounding. Never make the only readable text transparent; remove shimmer under reduced motion. |
| 24 | **Soft active glow** — selected or ready state | Use one static, restrained accent halo and optionally a short opacity pulse on activation. Do not animate giant blur/shadow backgrounds or pulse continuously on routine screens. Pair color with a label or icon. |
| 25 | **Toast transition** — brief status or undo | Enter with subtle fade/translation and leave quickly from a fixed, safe-area-aware position. Queue or deduplicate repeated messages, provide a persistent path for important errors, and give undo enough time. Announce status once and never trap focus. |
| 26 | **Directional arrow nudge** — genuinely directional link | Nudge only a decorative chevron on hover/focus; do not add arrows to every button. Mirror meaningful direction in RTL; keep text and target stable. |
| 27 | **Checkbox tick** — done/selected | Maintain native checkbox state and accessible description; animate a short tick reveal or tiny settle on the inner mark. No false completion, reflow, or pointer-only action. |
| 28 | **Swipe reveal/delete** — list item actions | A horizontal gesture reveals a clearly labeled action, not an irreversible commit by itself. Preserve vertical scroll and system Back; cancel partial gestures. Always offer a normal visible menu/button and use existing confirmation or undo rules. |
| 29 | **Pull-to-refresh** — scrollable feed | Prefer the platform's native gesture if it already works. When custom behavior is needed, trigger only from the top at a clear threshold; show real refresh state, cancel partial drags, preserve scroll position, prevent double fetch and add a normal Refresh action. |
| 30 | **Star rating** — real review/score | Use an accessible radio group or equivalent rating control. A short sequential fill can clarify the value; the semantic selection changes immediately. Display the numeric value and never generate fictitious ratings or reviews. |
| 31 | **Password strength meter** — credential setup | Give local, explainable strength feedback while typing using the product's validated rules. Avoid equating strength with security guarantees, transmitting passwords to unrelated services, or relying on color alone. Preserve native autocomplete and password-manager support. |
| 32 | **Copy feedback** — sharing a real value | Await the clipboard result before switching the icon/label to “Copied.” Restore the original label after a brief interval; show failure and an alternative when access is denied. Screen readers hear one concise status. |
| 33 | **Bottom sheet** — compact contextual actions | Open from the bottom, use a modest translate/fade and optional short settle. Keep a real close control, correct dialog semantics, focus handling, safe-area/keyboard fit and body-scroll behavior. A drag handle is supplemental, not mandatory. |
| 34 | **Upload progress ring** — legitimate transfer | Map ring stroke/scale to actual bytes or work, show percentage only if known, and reveal success only when the underlying operation succeeds. Indeterminate, error, cancel and retry must be distinct; accessible progress is not the animation itself. |
| 35 | **Accordion** — optional details | Keep an accessible button or native details/summary. If using height animation, measure only the panel's content and avoid global layout churn. Rapid reversal must not leave hidden content focusable; collapsed labels remain usable. |
| 36 | **Floating label** — dense forms | Use a persistent programmatic label; visually raise it when focused or populated without covering the value. Support autofill, validation errors, long translations, focus/blur and empty state. Never replace labels with placeholders. |
| 37 | **Fly-to-destination** — add to cart or collection | Move a decorative clone from item to destination, but update the count from the actual operation and ensure the user gets real textual feedback. Skip if target is off-screen; remove the clone on cancellation. Do not duplicate a transaction. |
| 38 | **Shared-element expansion** — card to detail | Preserve a recognizable anchor across views with FLIP or an existing shared-element transition. Reserve final sizes, activate the destination promptly, move focus to its appropriate heading/control, and restore scroll on Back. Avoid distorting text. |
| 39 | **Elastic edge response** — custom draggable sheet/list | Prefer native overscroll and pointer handling. Where custom behavior is essential, apply a clamped resistance to decorative movement only, settle quickly, and never intercept browser/system refresh or navigation gestures. |
| 40 | **Directional masked reveal** — media/hero | Reveal media using a small clipped region or a translating cover; prefer compositor-friendly transforms instead of complex per-frame masks. Keep text and CTA visible immediately; use a direct reveal on low-resource or reduced-motion paths. |
| 41 | **Staged modal focus** — dialogs and drawers | Visually separate the active layer from background with a low-opacity scrim. Optional tiny recession only on a decorative background layer, not essential content or fixed controls. Use native dialog or accessible modal semantics, focus trapping/restoration and correct Back/Escape behavior. |

### Pattern selection by surface

- **Everyday navigation/filters:** 01, 04, 07, 08, 16, 26, 35. Keep repeated interactions quick.
- **Data/status/async:** 05, 06, 12, 13, 17, 23, 25, 32, 34. The underlying state—not motion—is the source of truth.
- **Short affirmative milestones:** 10, 14, 17, 27, 30, 37. Celebrate earned outcomes, not ordinary clicks.
- **Touch and spatial continuity:** 09, 19, 28, 29, 33, 38, 39, 41. Provide non-gesture alternatives and respect platform controls.
- **Selective marketing/showcase:** 03, 11, 18, 22, 24, 40. Never use showpiece effects on information-dense lists or essential text by default.

## 3. Design craft audit: make it feel authored, not templated

Use only when the request covers visual design or UX polish. The objective is a recognizable product with clear hierarchy, not a universal aesthetic or a “human-designed” claim.

### Visual hierarchy and identity

- Determine the app's actual purpose, audience, top tasks, palette, type, and imagery from source and current screens. Keep brand-specific colors, fonts, ornaments, glass effects and gradients when they serve that identity; do not ban all cream, serif, gradient, sparkle, or pill elements. Remove them only when generic, repetitive, misleading, or distracting.
- Establish one primary action per task/view. Use secondary actions with visibly lower prominence. Prefer plain sections, compact rows and dividers over unnecessary nested cards, repeated identical feature cards or decorative line/pill badges.
- Use the real product UI, illustrations, and actual content where relevant. No fake Mac browser frame, stock-looking placeholder card, invented chart, artificial “online” signal, unearned badge, fake testimonial, made-up user count or unverifiable benchmark. Use a clearly labeled illustrative state when demo data is required.
- Align iconography with meaning, not decoration. Keep the existing cohesive icon set, stroke weight, sizes and alignment. Use concise labels for unfamiliar actions. Directional icons must have a navigation/expand/transfer purpose.
- Keep typography purposeful: a small hierarchy of headings, body, labels and metrics, consistent weights, line heights and spacing. Avoid arbitrary emphasis, gratuitous uppercase, tiny low-contrast subtitles and decorative typewriter effects. Arabic fonts and diacritics must remain legible; do not replace a carefully selected Arabic type system with a generic Latin fallback.
- Make backgrounds support content: reduce visual competition from grids, neon blobs, oversaturated glows and repeated gradients unless the product's aesthetic intentionally needs them. Respect the user-approved themes. Do not flatten a game world or remove meaningful branding to satisfy a generic checklist.
- Replace vague marketing with specific product benefits based on actual functionality. Button labels should state the actual outcome. Remove unsupported statistics rather than substituting guesswork. Ask for only missing details necessary to make truthful claims.
- For a public landing page, apply the five-second comprehension test: can a first-time viewer identify the product, intended user, benefit, and next action? Test relevant real first-screen content, not a fabricated testimonial.

### Usability and accessibility

- Inspect information architecture and frequent workflows before adding polish. Reduce redundant choices and nested navigation; preserve filtering, discoverability, form values and user work. Use the smallest useful menu, not the fewest features.
- Put frequent primary actions within reachable zones and make targets appropriately sized. Aim around 44×44 CSS px for major touch controls when feasible; apply actual WCAG target-size and spacing criteria rather than claiming 44px is the universal minimum. Preserve native system gestures, scroll and keyboard controls.
- Check focus appearance and order, contrast, text scaling, screen reader names, actual error explanations and visible controls. No reliance on hue, motion, hover or sound alone. Add a normal action alternative to hold, swipe and drag where relevant.
- Test the full viewport, including 320px compact phones, 390px common phones, folded and unfolded layouts, short landscape, tablet/desktop, virtual keyboard, safe areas, sticky CTAs and RTL. Avoid clipped content, overlays covering controls, fixed-height text containers and accidental horizontal scroll.
- Keep feedback immediate and honest. High-frequency controls should be effectively instant or use a tiny transition; don't add a 300ms ceremony to every tab, keyboard command, rep, or game input. Let longer work show a real status without delaying the result.

### Evidence-first audit output

When auditing, classify each relevant finding **PASS / FAIL / NOT VERIFIED / N/A**. Include actual route, file/line or selector, screenshot/trace when feasible, user impact, and a concrete minimal fix. Prioritize:
1. Blockers: lost work, inaccessible actions, unsafe or misleading interaction states.
2. Functional usability: clipping, broken controls, input/focus problems, inconsistent navigation or slow feedback.
3. Visual quality: hierarchy, spacing, brand coherence, contextual motion.
4. Optional polish: delightful effects that earn their cost.

For design revisions, show the actual before/after at matching viewport, state and theme. Explain the most consequential changes first. Avoid claiming that code or screenshots were tested when they were merely generated.

## 4. Motion system

Prefer the app's existing duration/easing tokens. If they do not exist, a small starting system is sufficient:

```css
:root {
  --motion-press: 110ms;
  --motion-fast: 160ms;
  --motion-state: 220ms;
  --motion-panel: 280ms;
  --motion-exit: 150ms;
  --motion-ease: cubic-bezier(.2, .7, .2, 1);
}
[data-motion-part] {
  transition:
    transform var(--motion-fast) var(--motion-ease),
    opacity var(--motion-fast) var(--motion-ease);
}
@media (prefers-reduced-motion: reduce) {
  [data-motion-part] {
    transition: none;
    animation: none;
  }
}
```

Illustrative tokens only: adapt to the current product. Scope CSS to the enhanced components; do not globally disable unrelated essential effects. Use more specific reduced-motion rules where needed and also check the preference in JavaScript before starting WAAPI, spring, or requestAnimationFrame animations.

- Respond at once to input. Short feedback first, longer motion only for spatial continuity. Exits are normally faster than entrances.
- Animate transform and opacity where practical; avoid transition: all, large blur, heavy shadows, broad backdrop filters, or repeatedly changing layout dimensions. Keep text and focus rings crisp.
- For moving shared elements, measure stable start and end rectangles once per change, update layout once, invert on an inner layer, then animate to identity. Batch DOM reads before writes. If a transform animation cannot preserve a hit target, choose a static target and animate a decorative child.
- Motion is interruptible: cancel obsolete animations, guard state updates, and retarget from the current visual state when appropriate. Clean up timers, listeners, RAF, animation handles and subscriptions on route/component teardown.
- Use CSS for simple states, Web Animations API or existing motion primitives for dynamic interpolation; add a dependency only when a real requirement justifies it. Keep the standard and low-memory/mobile paths distinct if necessary. Do not degrade the high-end path simply to improve a lightweight variant.
- Reduced motion means the same feature and feedback, without unnecessary translation, scaling, oscillation, shimmer, tilt or celebration. Do not remove meaningful loading, confirmation or focus cues.
- Do not use animationend/transitionend as the sole source of business state, request completion, focus management or navigation. Those events might be interrupted or absent.

### Performance budget and responsiveness

- Start with actual traces and bundle/asset baselines. Make a short interaction feel immediate; one-off effects commonly settle within roughly 100–350 ms, with exceptions for genuine spatial travel or long-running operations. Do not insert fixed delays to meet a number.
- Read and write layout in separate batches. Use one frame callback per actively moving component at most, and stop when idle. Reuse bounded elements, avoid unbounded observers/particles, avoid a new timer per list item, and clear transient GPU layers or will-change hints when no longer needed.
- Optimization order: remove redundant motion; prevent layout shift; use transforms/opacity; reduce costly paint or blur; bound per-frame work; lazy-load noncritical resources where appropriate; keep critical content and controls responsive.
- For sites, use real field or lab evidence and distinguish them. Web Vitals' good field thresholds (75th percentile, mobile and desktop separately) are LCP at most 2.5 s, INP at most 200 ms, and CLS at most 0.1. These are diagnostic targets, not an excuse to claim scores without measurements. For canvas/game menus, compare matched scene/device frame time, draw calls, memory and CPU/GPU cost rather than relying on site metrics alone.
- Test representative constrained hardware or throttling explicitly. Keep animations functional when frame rate drops. Gracefully reduce optional effects, particle count or blur; avoid lowering high-end visual quality unintentionally. Maintain actual reduced motion behavior on all paths, not only lightweight mode.

## 5. Verification and delivery

Test real interaction through the entry point used by the user:

1. Record the baseline, implement the smallest useful change, then compare it to the same screen and state.
2. Exercise the happy path, rapid repeated input, interruption/close, navigation, and error or offline cases when relevant. Assert final semantic state and action count, not arbitrary delays.
3. Verify keyboard activation, focus restoration, touch targets, screen-reader semantics, reduced motion, high contrast, and no accidental text highlighting. Go through native Back and virtual keyboard behavior in a PWA/Capacitor route when available.
4. Inspect compact portrait, landscape, foldable/tablet, dark/light, and RTL with actual content. Preserve existing spacing and avoid overflow, clipped popovers, unintended layout shifts, or conflicting gestures.
5. Profile representative performance if the effect adds per-frame work. Compare frame time, long tasks, layout/repaint activity, and resource cost before/after on like-for-like inputs. Target smooth motion appropriate to the device; never claim physical-device FPS based only on a software/browser run. Keep reduced-motion and low-resource experiences lean.
6. Run the project's relevant lint, typecheck, tests and build; include focused regression tests. If real-device or browser tests are unavailable, say so. Capture real before/after screenshots and, if useful, a short interaction recording rather than claiming a static mockup proves animation.
7. Report which interactions changed, why they matter, tests/results, cost/limitations, and any still-required device checks. Open or merge a PR only if authorized; do not change database or application architecture.

### Release UI quality gate (apply when asked for a ship-readiness review)

Check only features that exist and are in scope; use N/A or NOT VERIFIED instead of inventing evidence. Do not turn a UI polish task into a broad architecture/security/legal rewrite.

| Area | Verify |
|---|---|
| Core journey | Main navigation, CTA, form/action, loading, success, empty and recoverable error; deep links, Back, refresh and saved state. |
| Visual integrity | Matching theme, hierarchy, safe-area fit, long real content, image sizing/compression, no placeholder/false proof, offline fallback. |
| Accessibility | Keyboard, touch, zoom, contrast, alternative text, labels, reduced motion, meaningful accessible feedback, no focus traps except intentional modals. |
| Runtime | Load/interaction responsiveness, stale requests, duplicate actions, client errors, slow/offline and low-resource tests; no regressions in high-quality mode. |
| Public website surfaces | If applicable: titles/descriptions, identifiable share image/icon, valid links, intentional 404 behavior, indexing metadata appropriate to public pages, accurate contact information. |
| Privacy/support/legal | If applicable: actual data collection and permissions, relevant disclosures, licenses, accessible policy/support links, consent choice based on verified requirements. Never draft unsupported legal claims. Escalate security, payments, DB or jurisdiction-specific checks to the appropriate review workflow and user authorization. |

## References

- Inspiration: [Braxton Bruzzy's public reel](https://www.facebook.com/reel/2286968352177796/) (ten micro-interaction examples, visually reviewed). The implementation criteria above are original guidance, not copied code or video assets.
- [BraxCode Vault](https://braxcode.com/vault): public copyable prompts reviewed, including the motion list, often-overlooked UI details, design-quality/anti-template guidance, and pre-publish checklists. Two linked external PDF downloads (design polish and performance) were inaccessible during review; this skill does not claim to include those PDFs. The extended instructions, safeguards, and test criteria are original synthesis.
- [MDN: CSS transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions)
- [MDN: Web Animations API Element.animate](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate)
- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion)
- [WAI APG: Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) and [Menu button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)
- [web.dev: High-performance CSS animations](https://web.dev/articles/animations-guide) and [Web Vitals](https://web.dev/articles/vitals)
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
