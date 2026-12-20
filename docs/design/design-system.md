# Presentation design system

Baseline: P0 v1

## Visual reference

AI-Testing-Wireframes.pdf is the composition reference.

| Scene | Dark | Light | Visual anchor | Proposed steps |
|---|---:|---:|---|---:|
| Transformer | 1 | 6 | Tokens, vectors, neural paths and probabilities | 7 |
| Testing | 2 | 7 | Three divergent response paths | 4 |
| Evaluation | 3 | 8 | Three segmented metric rings | 4 |
| AI-Shield | 4 | 9 | Translucent shield and request signals | 3 |
| Demo | 5 | 10 | Six-stage curved workflow | 6 |

Preserve composition and narrative emphasis. Resolve incomplete
interactions through approved scene storyboards.

Request the optional Transformer.png and Shield-Light.png before
relevant visual sign-off or record the owner's waiver.

## Composition

Use a projector-first full-screen canvas at 1440 x 810.
Verify 1366 x 768 and 1920 x 1080.
Provide usable reflow at 390 x 844.

Maintain top navigation, technical section label, prominent heading,
supporting context, one dominant visualization, takeaway and controls.

Use restrained depth, flowing paths and purposeful signals.
Avoid dashboard grids, repetitive cards, rectangular architecture
nodes and decorative movement that competes with teaching.

Allow vertical reflow and simplified path geometry on narrow screens.
Keep explanations and controls reachable.

## Typography

CR-004 v1 preserves the existing sizes and uses local Google Fonts WOFF2 assets.

- Bricolage Grotesque (500, 600) for slide titles, headings, card titles, key statistics and popup headings. Slide titles remain 56-64 px at the reference size.
- DM Sans (400, 500, 600) for subtitles, body text, bullets, tables, diagram labels, buttons and navigation. Explanations remain 20-24 px.
- Chivo Mono (400, 500, 600) for code and technical references, with the existing 16-18 px annotation target.

Sizes apply to the reference canvas and require projector review.
Bundle licensed assets locally and record sources and obligations.
Use Lucide icons and text labels when logo rights are unclear.

## Semantic colours

| Role | Dark | Light |
|---|---|---|
| Background | #080D19 | #F8FAFC |
| Text | #F8FAFC | #101B34 |
| Secondary | #CBD5E1 | #475875 |
| Flow | #49DBFF | #0369A1 |
| Model | #B199FF | #7138C9 |
| Success | #41E6B2 | #047857 |
| Warning | #FFBF57 | #AD5208 |
| Error | #FF6685 | #BE123C |

Validate rendered contrast in each theme, including opacity, gradients
and overlays. Pair semantic colours with labels and symbols.

## Interaction

Default to dark unless a stored theme preference exists.
Start paused. Named navigation enters step one paused.
Next advances one step and explicitly crosses page boundaries.
Previous restores the preceding stable state.
Replay starts the current page again with its selected scenario and
clears stale visual results.
Re-entering a page restores its default scenario.
Autoplay always stops at page boundaries.
Theme changes preserve progress.

Right and Left arrows navigate. Space toggles playback.
Respect focused controls and avoid duplicate keyboard actions.
Escape closes the overlay before exiting fullscreen.
Deep Dive pauses playback and restores focus on close.
Keep playback paused after closing the overlay.
Provide fullscreen fallback when unsupported.
Never trigger an external launch through autoplay or page navigation.

## Motion

Use one timeline owner per animated property.
Proposed initial timing ranges:

- Control feedback 120-200 ms.
- Explanatory reveals 300-600 ms.
- Signal traversal 800-1500 ms.

Use stable scene states and cancellable transitions.
Stop inactive motion and release listeners, timers and GPU resources.

Transformer uses causal signal propagation.
Testing uses neutral branching before verdict disclosure.
Evaluation updates calculated rings independently.
AI-Shield stops outgoing signals on failure or rejection.
Demo follows verified stages with a deliberate final launch.

Reduced motion exposes equivalent information using stable changes.
A WebGL scene requires a readable fallback.

## Accessibility and visual verification

Target WCAG 2.2 AA-oriented design.
Provide semantic controls, visible focus, accessible names, readable
captions and keyboard operation.

Target contrast of 4.5:1 for normal text and 3:1 for large text
and meaningful graphics. Inspect actual rendered states.

Review meaningful stable steps in both themes.
Capture motion with recordings or before/during/after frames.
Inspect for overlap, clipping, unreadable paths, blank output,
incorrect sequencing and regressions.

Critical defects block use or materially misteach.
Major defects impair reading, interaction or required behaviour.
Minor defects are cosmetic and require disclosure.

Complete the full release matrix across five scenes, two themes
and four viewports. Record human projector sign-off independently.
