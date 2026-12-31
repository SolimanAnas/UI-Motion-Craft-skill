# Motion system

Read this before writing motion code, or when setting up motion tokens for a product.

## Tokens

Use the app's existing duration and easing tokens. If there are none, start here:

| Token              | Default                          | Use                                          |
| ------------------ | -------------------------------- | -------------------------------------------- |
| `--motion-press`   | 110 ms                           | Press-down response                          |
| `--motion-fast`    | 160 ms                           | Hover, focus, small color or opacity changes |
| `--motion-state`   | 220 ms                           | Toggles, selection, icon swaps               |
| `--motion-panel`   | 280 ms                           | Menus, sheets, accordions, shared elements   |
| `--motion-exit`    | 150 ms                           | Anything leaving                             |
| `--motion-ease`    | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Entering or moving on screen                 |
| `--motion-ease-in` | `cubic-bezier(0.4, 0, 1, 1)`     | Leaving the screen                           |
| `--motion-spring`  | `linear(…)` spring curve         | One small settle after a direct user action  |

`../assets/motion-craft.css` defines these, each duration multiplied by `--motion-scale`. Set that variable to `4` while reviewing to watch every transition in slow motion, then remove it.

## Choosing a duration

- **How often does it happen?** Something done a hundred times a day gets almost nothing. A keyboard shortcut or command palette gets no animation at all.
- **How far does it travel?** A checkbox tick needs less time than a full-height sheet. Scale duration with distance, within roughly 100–350 ms.
- **Who started it?** Respond to a person's action immediately. Never delay the result so the animation can finish.
- **Is it leaving?** Exits run faster than entrances, because attention has already moved on.

## Choosing a technique

1. **CSS transition** for two-state changes. It retargets from the current visual state when interrupted, which keyframes do not.
2. **CSS `@starting-style`** for entry from `display: none`, dialogs, and popovers.
3. **Web Animations API** for values only known at runtime, such as FLIP deltas.
4. **View Transitions** for route or large layout changes, behind a feature check.
5. **The project's existing motion library**, if it has one, for gestures, springs, and exit orchestration.
6. **A new dependency** only when a real requirement rules out everything above.

## Rules and their reasons

- **Animate `transform` and `opacity`; use `clip-path` for small areas.** Animating `width`, `height`, `top`, or `margin` recalculates layout every frame.
- **Name the transitioned properties.** `transition: all` animates changes nobody intended, including layout and focus outlines.
- **Animate a decorative child when the control itself must hold still.** A hit area that moves away from the pointer causes flicker and missed clicks.
- **Never enter from `scale(0)`.** Real objects do not appear from a point. Start around 0.95 with a fade.
- **Set `transform-origin` to the trigger.** A menu that grows from its own center looks unrelated to the button that opened it.
- **Gate hover effects** with `@media (hover: hover) and (pointer: fine)`. Touch screens otherwise leave hover states stuck on.
- **Keep motion interruptible.** Cancel obsolete animations, retarget from the current visual state, and clean up timers, listeners, animation frames, and observers on teardown.
- **Do not let `animationend` or `transitionend` own business state.** They may never fire if the element is hidden, interrupted, or motion is reduced.
- **Use `will-change` briefly or not at all.** Permanent hints cost memory, especially on phones.

## Reduced motion

Reduced motion means the same feature and feedback without travel, scaling, oscillation, shimmer, tilt, or celebration. Keep color, short fades, real progress, and focus cues.

```css
@media (prefers-reduced-motion: reduce) {
  .panel {
    transition: opacity var(--motion-fast) linear;
    transform: none;
  }
}
```

Scope the rule to the components you changed. JavaScript animations ignore CSS media queries, so check `matchMedia("(prefers-reduced-motion: reduce)")` each time one starts; the setting can change while the page is open.

## FLIP

Use FLIP when an element changes position or size and the layout must update at once:

1. **First:** measure the current rectangle, including any transform in progress.
2. **Last:** make the DOM change and measure again.
3. **Invert:** transform the element back to where it was.
4. **Play:** animate the transform to none.

Batch all reads before writes. Scaling distorts text and corner radii, so scale an inner layer or only translate. The `flip` helper in `../assets/motion-craft.js` handles translation for lists.

## Performance budget

- Start with a trace or bundle baseline. Compare before and after on the same screen, state, and device.
- Use one frame callback per moving component and stop it when idle. Avoid a timer or observer per list item.
- Work in this order: remove redundant motion, prevent layout shift, move to transforms and opacity, reduce blur and paint area, bound per-frame work, then lazy-load noncritical resources.
- Good Web Vitals at the 75th percentile are LCP at most 2.5 s, INP at most 200 ms, and CLS at most 0.1, measured separately for mobile and desktop. Report scores only when you measured them, and say whether they are lab or field data.
- For canvas and game menus, compare frame time, draw calls, and memory on a matched scene. Web Vitals alone will not show the cost.
- Reduce particle count, blur, and optional effects on constrained devices without lowering quality on capable ones.
