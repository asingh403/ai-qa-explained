# P4 v1 verification

Production build, strict TypeScript, lint, and 9 unit tests passed. The final targeted run passed all four P4 Chrome cases. The preceding regression run passed all 14 selected P1–P3 cases. An initial P4 projector fit check caught overflow on short desktop canvases. The final implementation uses a smaller ring on short canvases and puts the improvement view's evidence beside the rings on desktop.

| Requirement | Observed result |
|---|---|
| P4-R01 / P4-T01 | The ranks and top-K selection match the reviewed fixture. K=3 gives 2/3 precision and 2/4 recall. K=5 gives 3/5 precision and 3/4 recall. Unit tests confirm zero denominators format as N/A. |
| P4-R02 / P4-T02 | The draft has 1/2 coverage. Step 4 adds Test B and reaches 2/2. Switching K changes only retrieval metrics. Previous restores baseline coverage. Replay retains K, while reselecting Evaluation resets K to 5. Reduced-motion and the desktop/mobile layout checks passed. |
| P4-R03 / P4-T03 | Retrieval, draft generation, metric evaluation and improvement are visibly separate. The evidence review links Test A and Test B to KB-01 and KB-03, and distinguishes relevance, evidence support, business correctness and coverage. All metrics are identified as illustrative. |

[Unit coverage](../../../tests/unit/evaluation.test.ts) · [Browser coverage](../../../tests/e2e/evaluation.spec.ts)

## Wireframe comparison

Compared step 3 at K=5 against PDF pages 3 and 8. Both themes retain the three segmented rings in the reference order and colours, with 60% precision, 75% recall and 50% rule coverage. Fractions are printed below the rings. The K control and fixture label add interactive context. Step 4 adds the claim review beside compact rings on desktop and beneath the rings on mobile.

| Stage | Dark | Light |
|---|---|---|
| Retrieval | [Dark](dark-step-1.png) | [Light](light-step-1.png) |
| Generation | [Dark](dark-step-2.png) | [Light](light-step-2.png) |
| Evaluation | [Dark](dark-step-3.png) | [Light](light-step-3.png) |
| Improvement | [Dark](dark-step-4.png) | [Light](light-step-4.png) |

- Step 3 at [1366 × 768](step-3-1366x768.png), [1920 × 1080](step-3-1920x1080.png), [390 × 844](step-3-390x844.png).
- Step 4 at [1366 × 768](step-4-1366x768.png), [1920 × 1080](step-4-1920x1080.png), [390 × 844](step-4-390x844.png).
- Ranked retrieval [during motion](retrieval-during.png) and [settled](retrieval-settled.png).

Presenter rehearsal on physical hardware and human acceptance remain pending.
