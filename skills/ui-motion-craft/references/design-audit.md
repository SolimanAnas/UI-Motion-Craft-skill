# Design craft audit

Read this when the request covers visual design, UX polish, or an audit. The goal is a recognizable product with clear hierarchy, not a universal aesthetic or a "human-designed" claim.

## Visual hierarchy and identity

- Determine the app's actual purpose, audience, top tasks, palette, type, and imagery from source and current screens. Keep brand-specific colors, fonts, ornaments, glass effects and gradients when they serve that identity; do not ban all cream, serif, gradient, sparkle, or pill elements. Remove them only when generic, repetitive, misleading, or distracting.
- Establish one primary action per task/view. Use secondary actions with visibly lower prominence. Prefer plain sections, compact rows and dividers over unnecessary nested cards, repeated identical feature cards or decorative line/pill badges.
- Use the real product UI, illustrations, and actual content where relevant. No fake Mac browser frame, stock-looking placeholder card, invented chart, artificial “online” signal, unearned badge, fake testimonial, made-up user count or unverifiable benchmark. Use a clearly labeled illustrative state when demo data is required.
- Align iconography with meaning, not decoration. Keep the existing cohesive icon set, stroke weight, sizes and alignment. Use concise labels for unfamiliar actions. Directional icons must have a navigation/expand/transfer purpose.
- Keep typography purposeful: a small hierarchy of headings, body, labels and metrics, consistent weights, line heights and spacing. Avoid arbitrary emphasis, gratuitous uppercase, tiny low-contrast subtitles and decorative typewriter effects. Arabic fonts and diacritics must remain legible; do not replace a carefully selected Arabic type system with a generic Latin fallback.
- Make backgrounds support content: reduce visual competition from grids, neon blobs, oversaturated glows and repeated gradients unless the product's aesthetic intentionally needs them. Respect the user-approved themes. Do not flatten a game world or remove meaningful branding to satisfy a generic checklist.
- Replace vague marketing with specific product benefits based on actual functionality. Button labels should state the actual outcome. Remove unsupported statistics rather than substituting guesswork. Ask for only missing details necessary to make truthful claims.
- For a public landing page, apply the five-second comprehension test: can a first-time viewer identify the product, intended user, benefit, and next action? Test relevant real first-screen content, not a fabricated testimonial.

## Usability and accessibility

- Inspect information architecture and frequent workflows before adding polish. Reduce redundant choices and nested navigation; preserve filtering, discoverability, form values and user work. Use the smallest useful menu, not the fewest features.
- Put frequent primary actions within reachable zones and make targets appropriately sized. Aim around 44×44 CSS px for major touch controls when feasible; apply actual WCAG target-size and spacing criteria rather than claiming 44px is the universal minimum. Preserve native system gestures, scroll and keyboard controls.
- Check focus appearance and order, contrast, text scaling, screen reader names, actual error explanations and visible controls. No reliance on hue, motion, hover or sound alone. Add a normal action alternative to hold, swipe and drag where relevant.
- Test the full viewport, including 320px compact phones, 390px common phones, folded and unfolded layouts, short landscape, tablet/desktop, virtual keyboard, safe areas, sticky CTAs and RTL. Avoid clipped content, overlays covering controls, fixed-height text containers and accidental horizontal scroll.
- Keep feedback immediate and honest. High-frequency controls should be effectively instant or use a tiny transition; don't add a 300ms ceremony to every tab, keyboard command, rep, or game input. Let longer work show a real status without delaying the result.

## Evidence-first audit output

When auditing, classify each relevant finding **PASS / FAIL / NOT VERIFIED / N/A**. Include actual route, file/line or selector, screenshot/trace when feasible, user impact, and a concrete minimal fix. Prioritize:

1. Blockers: lost work, inaccessible actions, unsafe or misleading interaction states.
2. Functional usability: clipping, broken controls, input/focus problems, inconsistent navigation or slow feedback.
3. Visual quality: hierarchy, spacing, brand coherence, contextual motion.
4. Optional polish: delightful effects that earn their cost.

For design revisions, show the actual before/after at matching viewport, state and theme. Explain the most consequential changes first. Avoid claiming that code or screenshots were tested when they were merely generated.
