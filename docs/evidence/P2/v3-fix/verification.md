# P2 v3 — Steps 6 and 7 visual correction

## Verified behavior

| Step | Stable state | Motion |
|---|---|---|
| 5/7 | Full connected diagram from the reference, with illustrative 56%, 28%, and 16% probability bars. | Existing reveal. |
| 6/7 | Output path gains emphasis, and the projection strip shows vocabulary scores, softmax, and probabilities. | The stages appear in order, and the bars grow to the fixture values. |
| 7/7 | Verify is highlighted in the probability list and appears as the ninth token in the extended context. A return cue shows the next prediction. | The new token appears, then the return cue animates. |

Reduced motion exposes each stable state immediately. Both themes and the four target viewport sizes were checked in Chrome. The narrower layout scrolls vertically and has no horizontal overflow. Physical projector review remains pending.

P2-T01 and P2-T02 passed. Production build, strict TypeScript, lint, six unit tests and nine browser cases passed. After tightening the motion and viewport-reset assertions, all three focused P2 browser cases passed again. The wider P1 screenshot set was preserved.

| Step | Dark | Light | 390 × 844 |
|---|---|---|---|
| 5/7 | [Dark](dark-step-5.png) | [Light](light-step-5.png) | [Mobile](step-5-390x844.png) |
| 6/7 | [Dark](dark-step-6.png) | [Light](light-step-6.png) | [Mobile](step-6-390x844.png) |
| 7/7 | [Dark](dark-step-7.png) | [Light](light-step-7.png) | [Mobile](step-7-390x844.png) |

[Settled probability animation](motion-probabilities.png) · [Extended context](motion-next-context.png) · [Browser tests](../../../../tests/e2e/transformer.spec.ts)

Owner acceptance of the corrected P2 v3 remains pending.
