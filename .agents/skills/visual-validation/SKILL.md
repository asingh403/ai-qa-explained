---
name: visual-validation
description: Use during approved visual verification of ai-qa-explained to compare rendered scene states and motion with the approved storyboard, design system and wireframe references.
---

# Visual validation

## Inputs

Read AGENTS.md, the approved phase storyboard, design-system.md,
the relevant PDF pages and authorized capture locations.

## Procedure

1. Confirm phase authorization and identify required scene states.
2. Capture meaningful stable steps in dark and light themes.
3. Check the reference viewport and other required viewport sizes.
4. Compare composition, typography, colours, labels, control placement,
   path geometry, captions and progress.
5. Inspect clipping, overlap, blank output, focus and contrast.
6. Verify motion using a recording or before/during/after frames.
7. Check replay, scenario changes, reduced motion and applicable
   rendering fallback.
8. Recheck affected states after authorized corrections.

## Output

Record phase, requirement ID, theme, viewport, scene, step,
expected result, observed result, severity and actual evidence path.

Use Critical, Major or Minor as defined by the design system.
Identify missing evidence and pending human visual approval.

## Stop

Report required failures or unavailable evidence as blockers.
Never represent uninspected screenshots as passed.
Do not expand scope, approve deviations, invoke the external demo,
grant acceptance or authorize changes through this skill.
