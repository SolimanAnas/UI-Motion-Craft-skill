import {
  anchorPopover,
  asyncButton,
  duration,
  expandingSearch,
  glidingPill,
  holdToConfirm,
  magnetic,
  prefersReducedMotion,
  velocityTilt,
} from "../skills/ui-motion-craft/assets/motion-craft.js";

const $ = (selector) => document.querySelector(selector);

// Hero: each outline lights up as the thumb passes it.
const frames = [...document.querySelectorAll(".frames i")];
$("#big-switch").addEventListener("change", (event) => {
  if (prefersReducedMotion()) return;
  const ordered = event.target.checked ? frames : [...frames].reverse();
  const step = duration("--motion-state") / ordered.length;
  ordered.forEach((frame, index) =>
    frame.animate(
      { opacity: [0.6, 1, 0.6] },
      {
        delay: index * step,
        duration: step * 5,
      },
    ),
  );
});

$("#copy").addEventListener("click", async () => {
  let message = "Copied";
  try {
    await navigator.clipboard.writeText($("#command").textContent);
  } catch {
    message = "Select it";
    getSelection().selectAllChildren($("#command"));
  }
  $("#copy").textContent = message;
  $("#copy-status").textContent =
    message === "Copied"
      ? "Install command copied"
      : "Copying was blocked. The command is selected, so you can copy it.";
  setTimeout(() => ($("#copy").textContent = "Copy"), 2000);
});

// Page controls
glidingPill($("#speed"));
$("#speed").addEventListener("change", (event) => {
  document.documentElement.style.setProperty(
    "--motion-scale",
    event.target.value,
  );
});
$("#direction").addEventListener("change", (event) => {
  for (const stage of document.querySelectorAll(".stage")) {
    stage.dir = event.target.checked ? "rtl" : "ltr";
  }
  resetPeriod();
  resetPeriod = glidingPill($("#period"));
});

// Patterns
let resetPeriod = glidingPill($("#period"));
magnetic($("#magnet"));
velocityTilt($("#slider"));
expandingSearch($("#search"));

const cleared = () => ($("#hold-status").textContent = "Drafts cleared");
holdToConfirm($("#hold"), {
  onConfirm: cleared,
  onRequestConfirm: () => {
    $("#confirm").returnValue = "";
    $("#confirm").showModal();
  },
});
$("#confirm").addEventListener("close", (event) => {
  if (event.target.returnValue === "clear") cleared();
});

let loading = 0;
$("#reload").addEventListener("click", () => {
  clearTimeout(loading);
  $("#handoff").setAttribute("aria-busy", "true");
  loading = setTimeout(
    () => $("#handoff").setAttribute("aria-busy", "false"),
    1200,
  );
});

let exports = 0;
asyncButton($("#export"), {
  status: $("#export-status"),
  messages: {
    pending: "Exporting report",
    success: "Report exported",
    error: "Export failed. Try again.",
  },
  task: async ({ signal, report }) => {
    exports += 1;
    const fails = exports % 3 === 0;
    for (let step = 1; step <= 10; step += 1) {
      await new Promise((resolve) => setTimeout(resolve, 130));
      signal.throwIfAborted();
      if (fails && step === 7) throw new Error("Simulated failure");
      report(step / 10);
    }
  },
});

anchorPopover($("#menu-button"), $("#menu"));
$("#menu").addEventListener("click", (event) => {
  const choice = event.target.closest("button");
  if (!choice) return;
  $("#menu").hidePopover();
  $("#menu-status").textContent = `You chose “${choice.textContent.trim()}”`;
});

$("#heart").addEventListener("click", (event) => {
  const heart = event.currentTarget;
  const saved = heart.getAttribute("aria-pressed") !== "true";
  heart.dataset.celebrate = "";
  heart.setAttribute("aria-pressed", String(saved));
});
