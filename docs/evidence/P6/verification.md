# P6 v1 verification

Production build, strict TypeScript, lint and ten unit tests passed. The offline regression run passed 25 Chrome cases. The final focused run passed five Chrome cases after the workflow animation and caption refinements. The configured-launch run passed one Chrome case using an intercepted synthetic URL. The final build was restored to the unconfigured fallback.

| Requirement | Observed result |
|---|---|
| P6-R01 / P6-T01 | The typed path, embeddings, Atlas retrieval, configurable drafting model, reviewer UI and Excel export are documented against pinned source. Both themes reveal six connected stages in order. The connector animation settles and reduced motion renders the same end state. |
| P6-R02 / P6-T02 | The unconfigured app shows the two payment outcomes and a disabled launch at 6/6. Unit tests reject missing, malformed, local, credential-bearing and non-HTTPS URLs. The offline browser journeys made no requests outside the local preview. |
| P6-R03 / P6-T03 | The synthetic launch was absent at steps 1–5. Entering 6/6 and pressing Right caused no launch. Clicking the link opened an intercepted HTTPS page in a separate tab. The new tab had no opener or referrer, and the original presentation remained on 6/6. |

[Source matrix](source-matrix.md) · [URL validation tests](../../../tests/unit/demoUrl.test.ts) · [Browser tests](../../../tests/e2e/demo.spec.ts)

## Visual comparison

Compared the final state with PDF pages 5 and 10. Alternating icons, curved signal paths and stage order match the supplied composition. Generic local icons identify workflow roles. Verified product names appear as text. The example case and action state are additional so the last step works without the companion service.

| Step | Dark | Light |
|---|---|---|
| Typed input | [Dark](dark-step-1.png) | [Light](light-step-1.png) |
| AI-Shield | [Dark](dark-step-2.png) | [Light](light-step-2.png) |
| Mistral embeddings | [Dark](dark-step-3.png) | [Light](light-step-3.png) |
| Atlas retrieval | [Dark](dark-step-4.png) | [Light](light-step-4.png) |
| Model drafting | [Dark](dark-step-5.png) | [Light](light-step-5.png) |
| QA review and Excel | [Dark](dark-step-6.png) | [Light](light-step-6.png) |

Additional evidence: [1366 × 768](step-6-1366x768.png), [1920 × 1080](step-6-1920x1080.png), [390 × 844](step-6-390x844.png), [connector drawing](motion-during.png), [settled connector](motion-settled.png), and [synthetic configured action](synthetic-configured-launch.png).

## Remaining items

The reviewed branch is a candidate source revision. The deployed branch, production provider and public demo URL remain unconfirmed. The companion app was not opened or modified. Physical projector review and owner acceptance are pending.
