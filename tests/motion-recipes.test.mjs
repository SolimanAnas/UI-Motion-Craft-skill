import assert from "node:assert/strict";
import { test } from "node:test";
import {
  holdToConfirm,
  asyncButton,
} from "../skills/ui-motion-craft/assets/motion-craft.js";

class Button extends EventTarget {
  dataset = {};
  attributes = new Map();
  captures = new Set();
  values = new Map();
  style = {
    setProperty: (key, value) => this.values.set(key, value),
    removeProperty: (key) => this.values.delete(key),
  };
  setPointerCapture(id) {
    this.captures.add(id);
  }
  hasPointerCapture(id) {
    return this.captures.has(id);
  }
  releasePointerCapture(id) {
    this.captures.delete(id);
    emit(this, "lostpointercapture", { pointerId: id });
  }
  getBoundingClientRect() {
    return { left: 0, right: 100, top: 0, bottom: 50 };
  }
  setAttribute(key, value) {
    this.attributes.set(key, value);
  }
  getAttribute(key) {
    return this.attributes.get(key) ?? null;
  }
  removeAttribute(key) {
    this.attributes.delete(key);
  }
  querySelectorAll() {
    return [];
  }
}

function emit(target, type, props = {}) {
  target.dispatchEvent(Object.assign(new Event(type), props));
}
function setup(t) {
  const originals = Object.fromEntries(
    [
      "window",
      "document",
      "requestAnimationFrame",
      "cancelAnimationFrame",
      "performance",
    ].map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]),
  );
  let time = 0;
  globalThis.window = new EventTarget();
  globalThis.document = new EventTarget();
  globalThis.requestAnimationFrame = () => 1;
  globalThis.cancelAnimationFrame = () => {};
  Object.defineProperty(globalThis, "performance", {
    configurable: true,
    value: { now: () => time },
  });
  const cleanups = [];
  t.after(() => {
    for (const cleanup of cleanups) cleanup();
    for (const [key, descriptor] of Object.entries(originals)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  });
  const advance = (ms) => {
    time += ms;
  };
  advance.after = (callback) => cleanups.push(callback);
  return advance;
}
const down = (button, id = 1, primary = true) =>
  emit(button, "pointerdown", {
    pointerId: id,
    isPrimary: primary,
    button: 0,
    clientX: 50,
    clientY: 25,
  });
const up = (button, x = 50, y = 25) =>
  emit(button, "pointerup", { pointerId: 1, clientX: x, clientY: y });
const click = (button, detail = 1) => emit(button, "click", { detail });

test("hold confirms exactly once; a quick tap or keyboard asks for confirmation", (t) => {
  const advance = setup(t);
  const b = new Button();
  let confirmed = 0,
    requested = 0;
  advance.after(
    holdToConfirm(b, {
      onConfirm: () => confirmed++,
      onRequestConfirm: () => requested++,
    }),
  );
  down(b);
  advance(900);
  up(b);
  click(b);
  assert.equal(confirmed, 1);
  assert.equal(requested, 0);
  down(b);
  advance(100);
  up(b);
  click(b);
  click(b, 0);
  assert.equal(requested, 2);
  assert.equal(b.captures.size, 0);
});

test("hold cancels capture loss, outside release, backgrounding and premature release", (t) => {
  const advance = setup(t);
  const b = new Button();
  let confirmed = 0,
    requested = 0;
  advance.after(
    holdToConfirm(b, {
      onConfirm: () => confirmed++,
      onRequestConfirm: () => requested++,
    }),
  );
  down(b);
  advance(900);
  b.releasePointerCapture(1);
  up(b);
  click(b);
  down(b);
  advance(900);
  up(b, 120, 100);
  click(b);
  down(b);
  advance(900);
  emit(document, "visibilitychange");
  up(b);
  click(b);
  down(b);
  advance(500);
  up(b);
  click(b);
  assert.equal(confirmed, 0);
  assert.equal(requested, 0);
  assert.equal(b.captures.size, 0);
});

test("secondary pointer does not disrupt deliberate hold", (t) => {
  const advance = setup(t);
  const b = new Button();
  let confirmed = 0;
  advance.after(
    holdToConfirm(b, {
      onConfirm: () => confirmed++,
      onRequestConfirm: () => assert.fail("unexpected click"),
    }),
  );
  down(b);
  down(b, 2, false);
  emit(b, "pointercancel", { pointerId: 2 });
  advance(900);
  up(b);
  click(b);
  assert.equal(confirmed, 1);
});

test("async cleanup aborts once and resets reused button even if task later resolves", async () => {
  const b = new Button();
  const status = { textContent: "" };
  let resolve,
    signal,
    calls = 0;
  const stop = asyncButton(b, {
    status,
    messages: { pending: "Working", success: "Done" },
    task: ({ signal: value, report }) => {
      calls++;
      signal = value;
      report(0.5);
      return new Promise((r) => {
        resolve = r;
      });
    },
  });
  click(b);
  click(b);
  assert.equal(calls, 1);
  assert.equal(b.dataset.state, "pending");
  stop();
  assert.equal(signal.aborted, true);
  assert.equal(b.dataset.state, "idle");
  assert.equal(b.getAttribute("aria-disabled"), null);
  assert.equal(b.values.has("--progress"), false);
  assert.equal(status.textContent, "");
  resolve();
  await Promise.resolve();
  assert.equal(b.dataset.state, "idle");
});

test("failed async task can be retried without duplicate requests", async () => {
  const b = new Button();
  let attempts = 0;
  const stop = asyncButton(b, {
    task: async () => {
      if (++attempts === 1) throw Error("offline");
    },
  });
  click(b);
  await Promise.resolve();
  assert.equal(b.dataset.state, "error");
  click(b);
  click(b);
  await Promise.resolve();
  assert.equal(attempts, 2);
  assert.equal(b.dataset.state, "success");
  stop();
});
