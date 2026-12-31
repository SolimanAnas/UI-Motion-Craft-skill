# Verification and release gate

Read this before reporting any implementation as finished. Test through the entry point the user actually uses.

## Verification steps

1. Record the baseline, implement the smallest useful change, then compare it to the same screen and state.
2. Exercise the happy path, rapid repeated input, interruption/close, navigation, and error or offline cases when relevant. Assert final semantic state and action count, not arbitrary delays.
3. Verify keyboard activation, focus restoration, touch targets, screen-reader semantics, reduced motion, high contrast, and no accidental text highlighting. Go through native Back and virtual keyboard behavior in a PWA/Capacitor route when available.
4. Inspect compact portrait, landscape, foldable/tablet, dark/light, and RTL with actual content. Preserve existing spacing and avoid overflow, clipped popovers, unintended layout shifts, or conflicting gestures.
5. Profile representative performance if the effect adds per-frame work. Compare frame time, long tasks, layout/repaint activity, and resource cost before/after on like-for-like inputs. Target smooth motion appropriate to the device; never claim physical-device FPS based only on a software/browser run. Keep reduced-motion and low-resource experiences lean.
6. Run the project's relevant lint, typecheck, tests and build; include focused regression tests. If real-device or browser tests are unavailable, say so. Capture real before/after screenshots and, if useful, a short interaction recording rather than claiming a static mockup proves animation.
7. Report which interactions changed, why they matter, tests/results, cost/limitations, and any still-required device checks. Open or merge a PR only if authorized; do not change database or application architecture.

## Release UI quality gate (apply when asked for a ship-readiness review)

Check only features that exist and are in scope; use N/A or NOT VERIFIED instead of inventing evidence. Do not turn a UI polish task into a broad architecture/security/legal rewrite.

| Area                    | Verify                                                                                                                                                                                                                                                                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Core journey            | Main navigation, CTA, form/action, loading, success, empty and recoverable error; deep links, Back, refresh and saved state.                                                                                                                                                                                                            |
| Visual integrity        | Matching theme, hierarchy, safe-area fit, long real content, image sizing/compression, no placeholder/false proof, offline fallback.                                                                                                                                                                                                    |
| Accessibility           | Keyboard, touch, zoom, contrast, alternative text, labels, reduced motion, meaningful accessible feedback, no focus traps except intentional modals.                                                                                                                                                                                    |
| Runtime                 | Load/interaction responsiveness, stale requests, duplicate actions, client errors, slow/offline and low-resource tests; no regressions in high-quality mode.                                                                                                                                                                            |
| Public website surfaces | If applicable: titles/descriptions, identifiable share image/icon, valid links, intentional 404 behavior, indexing metadata appropriate to public pages, accurate contact information.                                                                                                                                                  |
| Privacy/support/legal   | If applicable: actual data collection and permissions, relevant disclosures, licenses, accessible policy/support links, consent choice based on verified requirements. Never draft unsupported legal claims. Escalate security, payments, DB or jurisdiction-specific checks to the appropriate review workflow and user authorization. |
