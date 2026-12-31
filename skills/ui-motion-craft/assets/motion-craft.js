/*
 * UI Motion Craft: dependency-free helpers for patterns 02–09 and FLIP.
 * Each function wires up one component and returns a cleanup function.
 * Copy the ones you need. See motion-craft.css for the matching styles.
 */

/** Check at the moment you animate: the setting can change while a page is open. */
export const prefersReducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Read a duration token from CSS so JavaScript and CSS stay in step. */
export function duration(token, element = document.documentElement) {
  const probe = document.createElement("i");
  probe.style.cssText = `position:absolute;transition-duration:var(${token})`;
  element.append(probe);
  const seconds = parseFloat(getComputedStyle(probe).transitionDuration);
  probe.remove();
  return (seconds || 0) * 1000;
}

/**
 * 02 Hold to confirm.
 * Holding past the threshold and releasing calls onConfirm once.
 * A quick tap, Enter, Space, or a screen-reader click calls onRequestConfirm,
 * which should open an ordinary confirmation dialog.
 */
export function holdToConfirm(
  button,
  { onConfirm, onRequestConfirm, holdMs = 800, tapMs = 250 },
) {
  const events = new AbortController();
  const { signal } = events;
  let pointer = null;
  let startedAt = 0;
  let frame = 0;
  let suppressClick = false;

  const reset = () => {
    cancelAnimationFrame(frame);
    const captured = pointer;
    pointer = null;
    if (captured !== null && button.hasPointerCapture(captured)) {
      button.releasePointerCapture(captured);
    }
    delete button.dataset.state;
    button.style.setProperty("--hold", 0);
  };

  const inside = ({ clientX, clientY }) => {
    const box = button.getBoundingClientRect();
    return (
      clientX >= box.left &&
      clientX <= box.right &&
      clientY >= box.top &&
      clientY <= box.bottom
    );
  };

  const tick = () => {
    const progress = clamp((performance.now() - startedAt) / holdMs, 0, 1);
    button.style.setProperty("--hold", progress);
    button.dataset.state = progress === 1 ? "ready" : "holding";
    if (progress < 1) frame = requestAnimationFrame(tick);
  };

  button.addEventListener(
    "pointerdown",
    (event) => {
      if (
        !event.isPrimary ||
        event.button !== 0 ||
        pointer !== null ||
        button.disabled ||
        button.getAttribute("aria-disabled") === "true"
      )
        return;
      suppressClick = false;
      pointer = event.pointerId;
      startedAt = performance.now();
      button.setPointerCapture(pointer);
      tick();
    },
    { signal },
  );

  button.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerId !== pointer) return;
      if (!inside(event)) {
        suppressClick = true;
        reset();
      }
    },
    { signal },
  );

  button.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerId !== pointer) return;
      const held = performance.now() - startedAt;
      // Anything longer than a tap was a hold, so its click must do nothing.
      const valid =
        inside(event) &&
        !button.disabled &&
        button.getAttribute("aria-disabled") !== "true";
      suppressClick = !valid || held > tapMs || held >= holdMs;
      reset();
      if (valid && held >= holdMs) onConfirm();
    },
    { signal },
  );

  button.addEventListener(
    "click",
    (event) => {
      if (button.disabled || button.getAttribute("aria-disabled") === "true")
        return;
      // detail is 0 for keyboard and assistive-technology clicks.
      if (suppressClick && event.detail !== 0) {
        suppressClick = false;
        return;
      }
      suppressClick = false;
      onRequestConfirm();
    },
    { signal },
  );

  const cancel = (event) => {
    if (
      pointer === null ||
      (event?.pointerId != null && event.pointerId !== pointer)
    )
      return;
    suppressClick = true;
    reset();
  };
  button.addEventListener("pointercancel", cancel, { signal });
  button.addEventListener("lostpointercapture", cancel, { signal });
  button.addEventListener("blur", cancel, { signal });
  window.addEventListener("blur", cancel, { signal });
  document.addEventListener("visibilitychange", cancel, { signal });
  // A long press on touch opens the system menu and would interrupt the hold.
  button.addEventListener(
    "contextmenu",
    (event) => pointer !== null && event.preventDefault(),
    { signal },
  );

  return () => {
    reset();
    events.abort();
  };
}

/** 03 Magnetic button: moves .mc-magnetic-face, never the button itself. */
export function magnetic(button, { reach = 6 } = {}) {
  const events = new AbortController();
  const { signal } = events;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  let box = null;
  let frame = 0;

  const release = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    box = null;
    button.style.removeProperty("--pull-x");
    button.style.removeProperty("--pull-y");
  };

  button.addEventListener(
    "pointermove",
    (event) => {
      if (!finePointer.matches || prefersReducedMotion() || frame) return;
      const { clientX, clientY } = event;
      frame = requestAnimationFrame(() => {
        frame = 0;
        box ??= button.getBoundingClientRect();
        const pull = (point, start, size) =>
          `${clamp((point - start) / size - 0.5, -0.5, 0.5) * 2 * reach}px`;
        button.style.setProperty(
          "--pull-x",
          pull(clientX, box.left, box.width),
        );
        button.style.setProperty(
          "--pull-y",
          pull(clientY, box.top, box.height),
        );
      });
    },
    { signal },
  );
  button.addEventListener("pointerleave", release, { signal });
  button.addEventListener("blur", release, { signal });
  window.addEventListener("resize", release, { signal });
  window.addEventListener("scroll", release, {
    signal,
    passive: true,
    capture: true,
  });

  return () => {
    release();
    events.abort();
  };
}

/** 04 Gliding pill: follows the checked radio. Measured, so RTL just works. */
export function glidingPill(group) {
  const events = new AbortController();
  const pill = group.querySelector(".mc-pill");

  const place = (animate) => {
    const label = group.querySelector("input:checked")?.closest("label");
    if (!label) {
      delete group.dataset.ready;
      return;
    }
    const outer = pill.getBoundingClientRect();
    const inner = label.getBoundingClientRect();
    if (!outer.width) return;
    group.toggleAttribute("data-animate", animate);
    for (const [name, value] of [
      ["top", inner.top - outer.top],
      ["right", outer.right - inner.right],
      ["bottom", outer.bottom - inner.bottom],
      ["left", inner.left - outer.left],
    ]) {
      pill.style.setProperty(`--pill-${name}`, `${value}px`);
    }
    group.dataset.ready = "";
  };

  group.addEventListener("change", () => place(true), {
    signal: events.signal,
  });
  // Covers font loading, translated labels, zoom, and container changes.
  const observer = new ResizeObserver(() => place(false));
  observer.observe(group);
  for (const label of group.querySelectorAll("label")) observer.observe(label);
  place(false);

  return () => {
    observer.disconnect();
    events.abort();
  };
}

/**
 * 06 Button-to-progress.
 * task receives { signal, report } and returns a promise.
 * Call report(0..1) only with measured progress. status is a live region.
 */
export function asyncButton(
  button,
  { task, status, messages = {}, resetMs = 1800 },
) {
  const events = new AbortController();
  let run = null;
  let timer = 0;

  const show = (state) => {
    button.dataset.state = state;
    for (const label of button.querySelectorAll("[data-label]")) {
      label.setAttribute("aria-hidden", String(label.dataset.label !== state));
    }
    if (status && messages[state]) status.textContent = messages[state];
  };

  const start = async () => {
    if (
      run ||
      button.disabled ||
      button.getAttribute("aria-disabled") === "true"
    )
      return;
    clearTimeout(timer);
    const current = (run = new AbortController());
    // aria-disabled keeps keyboard focus, which disabled would drop.
    button.setAttribute("aria-disabled", "true");
    button.style.setProperty("--progress", 0);
    show("pending");
    let result = "success";
    try {
      await task({
        signal: current.signal,
        report: (value) => {
          if (run === current)
            button.style.setProperty("--progress", clamp(value, 0, 1));
        },
      });
    } catch {
      result = "error";
    }
    if (run !== current) return;
    run = null;
    button.removeAttribute("aria-disabled");
    show(result);
    // An error label stays until the next attempt; success returns to normal.
    if (result === "success") timer = setTimeout(() => show("idle"), resetMs);
  };

  button.addEventListener("click", start, { signal: events.signal });
  show("idle");

  return () => {
    clearTimeout(timer);
    const current = run;
    run = null;
    current?.abort();
    events.abort();
    if (current) {
      button.removeAttribute("aria-disabled");
      button.style.removeProperty("--progress");
      show("idle");
      if (status && !messages.idle) status.textContent = "";
    }
  };
}

/**
 * 07 Origin-aware menu for a native popover.
 * The browser handles Escape, outside clicks, and returning focus.
 */
export function anchorPopover(trigger, popover, { gap = 8, edge = 8 } = {}) {
  const events = new AbortController();
  const { signal } = events;

  const place = () => {
    const anchor = trigger.getBoundingClientRect();
    // offset sizes ignore the opening scale, unlike getBoundingClientRect.
    const width = popover.offsetWidth;
    const height = popover.offsetHeight;
    const rtl = getComputedStyle(trigger).direction === "rtl";
    const below = innerHeight - anchor.bottom - gap - edge;
    const above = anchor.top - gap - edge;
    const up = height > below && above > below;
    const wanted = rtl ? anchor.right - width : anchor.left;
    const left = Math.max(edge, Math.min(wanted, innerWidth - width - edge));
    const top = up ? anchor.top - gap - height : anchor.bottom + gap;
    const originX = clamp(anchor.left + anchor.width / 2 - left, 0, width);
    popover.style.left = `${left}px`;
    popover.style.top = `${Math.max(edge, top)}px`;
    popover.style.setProperty("--origin", `${originX}px ${up ? "100%" : "0%"}`);
  };

  const follow = () => popover.matches(":popover-open") && place();
  popover.addEventListener(
    "toggle",
    (event) => {
      const open = event.newState === "open";
      trigger.setAttribute("aria-expanded", String(open));
    },
    { signal },
  );
  // The popover has no size yet here; the next frame runs before first paint.
  popover.addEventListener(
    "beforetoggle",
    (event) => event.newState === "open" && requestAnimationFrame(follow),
    { signal },
  );
  window.addEventListener("resize", follow, { signal });
  window.addEventListener("scroll", follow, {
    signal,
    passive: true,
    capture: true,
  });
  trigger.setAttribute("aria-expanded", "false");

  return () => events.abort();
}

/** 08 Search expand: keeps the input mounted, so text and caret survive. */
export function expandingSearch(root, { onClose } = {}) {
  const events = new AbortController();
  const { signal } = events;
  const opener = root.querySelector("[data-search-open]");
  const closer = root.querySelector("[data-search-close]");
  const input = root.querySelector("input");

  const setOpen = (open) => {
    root.toggleAttribute("data-open", open);
    opener.setAttribute("aria-expanded", String(open));
    if (open) {
      // Apply the visible state first: hidden elements cannot take focus.
      input.getBoundingClientRect();
      input.focus();
    } else {
      opener.focus();
      onClose?.();
    }
  };

  opener.addEventListener("click", () => setOpen(true), { signal });
  closer.addEventListener("click", () => setOpen(false), { signal });
  root.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || event.isComposing) return;
      if (!root.hasAttribute("data-open")) return;
      event.preventDefault();
      setOpen(false);
    },
    { signal },
  );
  opener.setAttribute("aria-expanded", "false");

  return () => events.abort();
}

/** 09 Velocity tilt: the bubble leans with speed; the range keeps its value. */
export function velocityTilt(root, { max = 8, format = String } = {}) {
  const events = new AbortController();
  const input = root.querySelector("input");
  const bubble = root.querySelector(".mc-slider-bubble");
  let lean = 0;
  let target = 0;
  let lastX = 0;
  let lastAt = 0;
  let lastFrame = 0;
  let frame = 0;

  const ratio = () => (input.value - input.min) / (input.max - input.min || 1);

  const settle = (now) => {
    const elapsed = Math.min(now - lastFrame, 50);
    lastFrame = now;
    // Exponential smoothing by elapsed time looks the same at 60 and 120 Hz.
    lean += (target - lean) * (1 - Math.exp(-elapsed / 60));
    target *= Math.exp(-elapsed / 80);
    const done = Math.abs(lean) < 0.05 && Math.abs(target) < 0.05;
    if (done) lean = target = 0;
    bubble.style.setProperty("--lean", `${lean.toFixed(2)}deg`);
    frame = done ? 0 : requestAnimationFrame(settle);
  };

  const update = () => {
    const now = performance.now();
    const rtl = getComputedStyle(root).direction === "rtl";
    const x = ratio() * root.clientWidth * (rtl ? -1 : 1);
    bubble.textContent = format(input.value);
    root.style.setProperty("--ratio", ratio());
    if (!prefersReducedMotion()) {
      const speed = (x - lastX) / Math.max(now - lastAt, 16);
      target = clamp(speed * -10, -max, max);
      if (!frame) {
        lastFrame = now;
        frame = requestAnimationFrame(settle);
      }
    }
    lastX = x;
    lastAt = now;
  };

  input.addEventListener("input", update, { signal: events.signal });
  bubble.textContent = format(input.value);
  root.style.setProperty("--ratio", ratio());

  return () => {
    cancelAnimationFrame(frame);
    events.abort();
  };
}

/**
 * FLIP for lists: animate elements from their old places after a DOM change.
 * Usage: flip(list.children, () => list.append(list.firstElementChild))
 */
export function flip(elements, change) {
  const items = [...elements];
  const before = items.map((item) => item.getBoundingClientRect());
  change();
  if (prefersReducedMotion()) return;
  // Cancel earlier runs after measuring, so interruptions start where they are.
  for (const item of items) {
    for (const animation of item.getAnimations()) {
      if (animation.id === "mc-flip") animation.cancel();
    }
  }
  const after = items.map((item) => item.getBoundingClientRect());
  const ms = duration("--motion-panel");
  items.forEach((item, index) => {
    const x = before[index].left - after[index].left;
    const y = before[index].top - after[index].top;
    if (!item.isConnected || (!x && !y)) return;
    item.animate(
      { transform: [`translate(${x}px, ${y}px)`, "none"] },
      { id: "mc-flip", duration: ms, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
    );
  });
}
