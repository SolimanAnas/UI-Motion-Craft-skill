# Stack recipes

Read only the section for the project's stack. Check installed versions before using an API, and follow the project's own conventions first.

- [Modern CSS](#modern-css)
- [View Transitions](#view-transitions)
- [React with Motion](#react-with-motion)
- [Vue](#vue)
- [Svelte](#svelte)
- [Tailwind CSS](#tailwind-css)
- [PWA and Capacitor](#pwa-and-capacitor)

## Modern CSS

Entry and exit for a dialog or popover, with no JavaScript:

```css
.sheet {
  opacity: 0;
  transform: translateY(1rem);
  transition:
    opacity var(--motion-exit) var(--motion-ease-in),
    transform var(--motion-exit) var(--motion-ease-in),
    overlay var(--motion-exit) allow-discrete,
    display var(--motion-exit) allow-discrete;
}
.sheet[open] {
  opacity: 1;
  transform: none;
  transition-duration: var(--motion-panel);
  transition-timing-function: var(--motion-ease);
}
@starting-style {
  .sheet[open] {
    opacity: 0;
    transform: translateY(1rem);
  }
}
```

The closed state holds the exit timing and the open state holds the entry timing. Browsers without `@starting-style` show the sheet at once, which is a good fallback.

An accordion on native `<details>`. The height animation runs layout, so keep the panel small:

```css
@supports (interpolate-size: allow-keywords) {
  details {
    interpolate-size: allow-keywords;
  }
  details::details-content {
    block-size: 0;
    overflow: clip;
    transition:
      block-size var(--motion-panel) var(--motion-ease),
      content-visibility var(--motion-panel) allow-discrete;
  }
  details[open]::details-content {
    block-size: auto;
  }
}
```

Scroll-driven animation is an enhancement, so put the visible end state outside the feature check:

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .figure {
      animation: settle linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 60%;
    }
  }
}
@keyframes settle {
  from {
    transform: translateY(1.5rem);
  }
}
```

## View Transitions

```js
function updateView(render) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) return render();
  return document.startViewTransition(render).updateCallbackDone;
}
```

- Give each shared element a `view-transition-name` that is unique on the page. A duplicate cancels the whole transition.
- The page ignores input while the transition runs, so keep it under about 300 ms.
- Move focus to the new view's heading after the update, and restore scroll position on Back.

## React with Motion

Use this only if `motion` or `framer-motion` is already installed. Newer versions import from `motion/react`; older projects import from `framer-motion`.

```tsx
import { AnimatePresence, MotionConfig, motion } from "motion/react";

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <MotionConfig reducedMotion="user">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={tab.id === active}
          onClick={() => onChange(tab.id)}
        >
          {tab.id === active && (
            <motion.span
              layoutId="tab-pill"
              className="pill"
              transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
            />
          )}
          <span className="label">{tab.label}</span>
        </button>
      ))}
    </MotionConfig>
  );
}
```

- `reducedMotion="user"` disables transform and layout animation and keeps opacity. Put it once near the app root.
- `layoutId` is global. Wrap repeated groups in `LayoutGroup` with an `id`, or pills will fly between them.
- Exits need `AnimatePresence` around the conditional child and a stable `key`. Do not use the list index.
- Drive pointer-following values with `useMotionValue` so each move does not re-render the component.
- Use `<AnimatePresence initial={false}>` for content already present on load.

Without a library, port the helpers from `../assets/motion-craft.js` into an effect. Each returns a cleanup function that you can return from `useEffect`.

## Vue

```vue
<Transition name="menu">
  <div v-if="open" class="menu"><slot /></div>
</Transition>

<style scoped>
.menu-enter-active {
  transition:
    opacity var(--motion-state) var(--motion-ease),
    transform var(--motion-state) var(--motion-ease);
}
.menu-leave-active {
  transition: opacity var(--motion-exit) var(--motion-ease-in);
}
.menu-enter-from {
  opacity: 0;
  transform: scale(0.96);
}
.menu-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .menu-enter-from {
    transform: none;
  }
}
</style>
```

`<TransitionGroup>` applies FLIP to moved items through the `-move` class. Keys must be stable.

## Svelte

```svelte
<script>
  import { scale } from "svelte/transition";
  import { prefersReducedMotion } from "svelte/motion";

  let { open, children } = $props();
</script>

{#if open}
  <div transition:scale={{ start: prefersReducedMotion.current ? 1 : 0.96, duration: 180 }}>
    {@render children()}
  </div>
{/if}
```

`prefersReducedMotion` needs Svelte 5.7 or later; use `matchMedia` before that. `transition:` reverses cleanly when interrupted, while separate `in:` and `out:` do not. Use `animate:flip` for keyed lists.

## Tailwind CSS

- Replace `transition-all` with the properties you mean: `transition-[transform,opacity]`.
- Pair movement with `motion-reduce:transform-none`, or add it only under `motion-safe:`.
- Map project tokens into the theme instead of repeating values such as `duration-[220ms]`.
- Use logical utilities (`ms-*`, `start-*`) so layouts mirror in RTL, and `rtl:` variants for directional movement.

## PWA and Capacitor

- Pad fixed bars and sheets with `env(safe-area-inset-*)`, and set `viewport-fit=cover`.
- Hardware Back should close the top layer first, then navigate. Test with a menu, sheet, and search open.
- Size full-height layers with `dvh` and check them with the keyboard open.
- Do not fight the system edge-swipe. Keep custom horizontal gestures away from screen edges.
- Pause decorative motion when `document.hidden` is true. Use haptics only if the project already has them, once per committed action.
