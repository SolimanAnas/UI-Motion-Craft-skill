# Core patterns 01–10

Read the entry for each pattern you are about to build. Every entry gives the use case, the build rules, and a **gate**: the condition that must hold before the work counts as done. Timings are adjustable defaults.

Working code for all ten is in `../assets/motion-craft.css` and `../assets/motion-craft.js`. Copy only the parts you need and rename them to fit the project.

| Pattern                   | Code to start from                     |
| ------------------------- | -------------------------------------- |
| 01 Toggle squash          | CSS `.mc-switch`                       |
| 02 Hold to confirm        | CSS `.mc-hold`, JS `holdToConfirm`     |
| 03 Magnetic button        | CSS `.mc-magnetic`, JS `magnetic`      |
| 04 Gliding selection pill | CSS `.mc-segmented`, JS `glidingPill`  |
| 05 Skeleton-to-content    | CSS `.mc-handoff`                      |
| 06 Button-to-progress     | CSS `.mc-action`, JS `asyncButton`     |
| 07 Origin-aware menu      | CSS `.mc-popover`, JS `anchorPopover`  |
| 08 Search expand          | CSS `.mc-search`, JS `expandingSearch` |
| 09 Velocity tilt          | CSS `.mc-slider`, JS `velocityTilt`    |
| 10 Liquid heart           | CSS `.mc-heart`                        |

## 01 — Toggle squash

**Use:** switches, mute, theme, filters, equipment toggles.

- On press, briefly compress or stretch an inner thumb; on activation slide the thumb to its new state and let it settle with a small recovery.
- Animate the decorative thumb, not the entire switch or its hit region. Track and icon reflect the underlying state immediately.
- Use a native input or accessible switch. Keep its name, checked state, focus, disabled state, and keyboard interaction intact.
- Suggested scale range 0.92–1.08; 100–150 ms press, 180–240 ms settle. Avoid exaggerated bounce.

**Gate:** rapid on/off taps always finish in the latest checked state; reduced motion snaps directly to it.

## 02 — Hold to confirm

**Use:** a deliberate high-impact local action, but only where appropriate to the existing product.

- Display an explicit instruction, e.g. “Hold to reset”. During a continuous press, fill the control or ring from 0 to 100% and make readiness unmistakable.
- Require a complete deliberate gesture and, preferably, release after reaching the threshold. Cancel on early release, pointer cancellation, leaving the allowed region, loss of focus, route departure, or app backgrounding. Do not fire a second click on release.
- Use monotonic elapsed time (e.g. performance.now), pointer capture where suitable, and a single guarded activation. Derive progress from elapsed time; do not count animation frames.
- Provide an equally discoverable normal keyboard/screen-reader confirmation path (ordinary confirmation dialog or explicit Confirm button). Do not require someone to sustain physical pressure.
- A 650–1000 ms threshold is a starting point, not a universal requirement. A hold gesture never substitutes for permissions, explicit confirmation, or backend safety checks.

**Gate:** early release never commits; completed confirmation fires exactly once; reduced motion retains the same confirmation semantics and accessible indication.

## 03 — Magnetic button

**Use:** a primary desktop CTA, small decorative hover feedback.

- A restrained inner surface follows the pointer toward its center by a few pixels, easing back when the pointer leaves. Keep the outer button's hitbox, position, focus outline, and label stable.
- Only enable on a fine pointer with genuine hover. Touch devices get a simple press response; keyboards receive a visible focus state.
- Cap displacement around 4–8 CSS px. Sample pointer changes at most once per animation frame; cache the initial bounds and cancel on leave, blur, scroll/resize, and unmount.
- Avoid on dense lists, precise editing controls, or in-game steering and touch-control zones.

**Gate:** the actual clickable target never moves; repeated pointer activity leaves no permanent animation loop.

## 04 — Gliding selection pill

**Use:** segmented controls, period selectors, tabs, level or difficulty selectors.

- Use one shared highlight behind the selected label that travels from the previous item's bounds to the new one's bounds. Keep the labels stable and readable.
- For equal-width options, translate the highlight with a measured index. For variable widths, use FLIP (first / last / invert / play), an inner transform, or the project's existing shared-layout animation.
- Recalculate on resize, font load, localization, and direction changes. Use logical placement or actual element bounds for RTL; never assume the first tab is physically left.
- Update selected semantics and content immediately, independently of the animation. Cancel or retarget motion when selection changes again.

**Gate:** rapid selection, long Arabic labels, dynamic width, RTL, and keyboard navigation select the correct item with no visual drift.

## 05 — Skeleton-to-content handoff

**Use:** asynchronous cards, dashboards, search results, lists with real latency.

- Reserve the final content geometry from the beginning; placeholder image, title, and text align with their loaded equivalents. This prevents a visible jump.
- Only display a skeleton if loading warrants it; do not force artificial delay. Crossfade the correctly laid-out final content over the skeleton once data is ready, then remove the placeholder.
- Optional soft shimmer is local, finite, and absent in reduced motion or lightweight mode. Do not shimmer entire large pages indefinitely.
- Keep loading, empty, offline, error and retry states distinct. Use aria-busy on the relevant region; placeholders are decorative and hidden from assistive technology.

**Gate:** slow, instant, failed and cancelled requests resolve cleanly; no layout shift or stuck shimmer; stale responses cannot replace newer data.

## 06 — Button-to-progress

**Use:** export, upload, download, save, sync, installation or long-running work.

- Keep the button's overall footprint stable; transform its inner label/surface into a progress track or loading state, then show success or error and return to the normal action.
- If actual progress is available, use real measured values and accessible progress semantics. If unknown, show an honest indeterminate state. Never manufacture 80%, 99%, or success from a timer.
- Prevent duplicate submissions while work is active. If safe cancellation exists, expose it. If failure occurs, leave understandable feedback and a retry path.
- Animation never owns the promise/task lifecycle: success and error are controlled by the actual result. A fast result can skip the visual transition.

**Gate:** double tap, network loss, cancellation, immediate success, and retry are tested; no success on failure.

## 07 — Origin-aware menu

**Use:** overflow menus, context actions, compact popovers.

- Anchor the menu to its trigger and animate as if emerging from that location: a restrained scale (e.g. 0.96 to 1) plus opacity; set the transform origin to the actual nearest corner/edge.
- Determine placement after measuring available space. Flip or shift near viewport edges, notches, fold seams, and RTL. Avoid clipping in scrolling containers; use the app's existing popover, portal or top-layer approach.
- Preserve accessible expanded state, keyboard navigation appropriate to the control, Escape/outside dismissal, and focus restoration. If it is a simple disclosure of links, do not misuse ARIA menu roles.

**Gate:** inspect all screen edges, nested scrolling, landscape, RTL, and closing during opening; focus returns to the invoking control.

## 08 — Search expand

**Use:** a compact search icon that opens an input, filter/search affordance in constrained headers.

- Visually expand from the existing icon/anchor into a stable field. Use a reserved layout region, overlay, or FLIP to avoid pushing unrelated controls around. Prefer a small change over moving the entire page.
- On activation provide immediate input focus and a clear label. Preserve the query, caret, selection, result ordering and IME composition. Do not rebuild the input on each keystroke.
- Escape, explicit close, and mobile Back should close search predictably; clear query only on explicit clear or the product's existing behavior. Cancel stale requests.
- Respect keyboard appearance, safe areas, and the compact/mobile layout.

**Gate:** keyboard, touch, IME, empty/no-result, close/reopen, and long search strings; no content overflow or lost input.

## 09 — Velocity tilt

**Use:** a slider thumb's tooltip, a draggable card or handle, or optional desktop drag feedback.

- Make the decorative tooltip or inner layer lean only slightly in the direction of movement, proportional to smoothed pointer velocity. Return to neutral on stop or release.
- Derive velocity from displacement and elapsed time; clamp spikes and angle (about ±4–8 degrees). Use time-aware smoothing rather than a fixed amount per frame.
- Keep the input value and geometry authoritative. Do not rotate or displace its actual hit area, change drag boundaries, interfere with scrolling, or attach this ornament to a game physics loop.
- Native range input and keyboard arrows remain functional. Disable rotation on reduced motion or constrained devices.

**Gate:** fast direction reversals, drag outside bounds, pointer cancellation, keyboard changes, and release result in a stable final value and neutral visual.

## 10 — Liquid heart

**Use:** favorite, saved item, like, bookmark, collectible or positive moment (only if the existing feature uses that metaphor).

- Animate a small icon from outline to solid using the existing SVG path, fill or clipped reveal; add one soft squash/recovery or restrained local ripple.
- Keep the real saved/liked state and accessible aria-pressed state synchronized. If persistence fails, restore the actual state and show an appropriate error rather than celebrating false success.
- Use one brief accent-colored effect inside a bounded area, not constant particles or a full-screen effect. A reduced-motion variant changes fill immediately.
- When unliking or removing a favorite, use a quiet reversal instead of a celebratory burst.

**Gate:** rapid toggles and rejected persistence end with the correct state; no runaway particles or accessibility noise.
