# P2 v3 verification

## Results

| Requirement | Observed result | Evidence |
|---|---|---|
| P2-R01 / P2-T01 | Seven stable steps in both themes. At 4/7 only attention paths appear. At 5/7 the aligned token, ID, and vector columns connect to the attention paths and feed-forward network, with all three probability bars visible. The complete diagram persists at 6/7, and 7/7 adds the selection and repeat cue. Back navigation, Replay, Deep Dive, and reduced motion passed. | [Browser tests](../../../../tests/e2e/transformer.spec.ts) and the screenshots below |
| P2-R02 / P2-T02 | All 36 drawn attention paths use permitted current or earlier token positions. Deep Dive shows 28 masked future positions. The illustrative bars show 56%, 28%, and 16%, totaling 100%. | [Fixture tests](../../../../tests/unit/transformer.test.ts), [full state](dark-step-5.png) |

Strict TypeScript, production build, lint, and six unit tests passed. Nine Chrome browser cases passed, including three P2 cases and six P1 regression cases. Historical P1 visual captures were preserved.

## Visual comparison

The user-supplied screenshot and PDF pages 1 and 6 were the references. The desktop 5/7 composition shows each requested lane in the reference order. The causal link directions and actual percentage bar lengths encode the illustrative fixture. The full layout fits all three tested desktop canvases. At 390 px, the diagram reflows into vertical sections with scrolling and no horizontal overflow.

| State | Dark | Light |
|---|---|---|
| 1/7 · Agent and model | [Dark](dark-step-1.png) | [Light](light-step-1.png) |
| 2/7 · Tokens and IDs | [Dark](dark-step-2.png) | [Light](light-step-2.png) |
| 3/7 · Vectors | [Dark](dark-step-3.png) | [Light](light-step-3.png) |
| 4/7 · Curved attention | [Dark](dark-step-4.png) | [Light](light-step-4.png) |
| 5/7 · Full composition | [Dark](dark-step-5.png) | [Light](light-step-5.png) |
| 6/7 · Probability explanation | [Dark](dark-step-6.png) | [Light](light-step-6.png) |
| 7/7 · Selection and repeat | [Dark](dark-step-7.png) | [Light](light-step-7.png) |

- Step 5 reflow and projector sizes: [1366 × 768](step-5-1366x768.png), [1920 × 1080](step-5-1920x1080.png), [390 × 844](step-5-390x844.png).
- Animation sequence: [before](motion-before.png), [during](motion-during.png), [after](motion-after.png).

Owner acceptance and physical projector review remain pending.
