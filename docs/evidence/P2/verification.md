# P2 v1 verification

## Results

| Requirement | Result | Evidence |
|---|---|---|
| P2-R01 / P2-T01 | Passed on Chrome. Seven steps in both themes, previous, replay, Deep Dive, reduced motion and animated reveal. No horizontal overflow at target sizes. The 390 px layout scrolls vertically. | [Browser tests](../../../tests/e2e/transformer.spec.ts), screenshots below |
| P2-R02 / P2-T02 | Passed. Pieces reconstruct the prompt, future positions have zero weight, every causal row normalizes, and probabilities total 100% including Other. Labels identify the simulated values. | [Fixture tests](../../../tests/unit/transformer.test.ts), [attention state](dark-step-4.png), [probability state](light-step-6.png) |

Strict TypeScript, production build and ESLint passed. All 6 unit tests passed. Three P2 browser tests passed on the final targeted run. Six P1 browser regression cases passed during the preceding run. The final CSS adjustment shortened the caption region on short desktop viewports after a measured overflow at 1366 × 768. The original P1 visual evidence was preserved.

## Visual review

Compared the scene with PDF pages 1 and 6. The staged pipeline follows the wireframe sequence. A triangular matrix replaces curved attention paths to show the causal mask explicitly. Inspected the header, step labels, viewport fit, wrapping, animation and caption. No critical or major layout defects were observed in the captures.

| Step | Dark at 1440 × 810 | Light at 1440 × 810 |
|---|---|---|
| 1. Agent and model | [Dark](dark-step-1.png) | [Light](light-step-1.png) |
| 2. Tokens and IDs | [Dark](dark-step-2.png) | [Light](light-step-2.png) |
| 3. Embeddings and position | [Dark](dark-step-3.png) | [Light](light-step-3.png) |
| 4. Causal attention | [Dark](dark-step-4.png) | [Light](light-step-4.png) |
| 5. Feed-forward | [Dark](dark-step-5.png) | [Light](light-step-5.png) |
| 6. Next-token probabilities | [Dark](dark-step-6.png) | [Light](light-step-6.png) |
| 7. Selection and repeat | [Dark](dark-step-7.png) | [Light](light-step-7.png) |

- Final step layouts: [1366 × 768](step-7-1366x768.png), [1920 × 1080](step-7-1920x1080.png), [390 × 844](step-7-390x844.png).
- Motion: [before](motion-before.png), [during](motion-during.png), [after](motion-after.png).

## Pending human visual review

The supplemental Transformer.png is unavailable. The owner must supply it for comparison or waive it explicitly before P2 visual sign-off. The four-minute duration is a presenter-paced target and remains unverified on physical presenter hardware.
