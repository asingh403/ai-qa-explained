# P5 v1 verification

Production build, strict TypeScript, lint, and nine unit tests passed. The final targeted run passed all four P5 Chrome cases. The preceding regression run passed all 18 selected P1–P4 cases. The P5 browser journeys made zero requests outside the local preview.

| Requirement | Observed result |
|---|---|
| P5-R01 / P5-T01 | Allowed renders the outgoing retrieval stream. The incoming request, central translucent shield and right-hand retrieval destination align with the supplied PDF. |
| P5-R02 / P5-T02 | Blocked displays a policy rejection and removes any previously active outgoing SVG signal. |
| P5-R03 / P5-T03 | Unavailable displays a service failure and no downstream signal. Selecting Allowed and replaying restored the retrieval path. |
| P5-R04 / P5-T04 | The false positive and false negative use opposite human labels. Deep Dive explains input moderation, output moderation and tool-action checks. Reduced motion preserves outcomes without moving signals. |

[Browser tests](../../../tests/e2e/shield.spec.ts)

## Visual comparison

Compared the allowed state with PDF page 4 in dark and page 9 in light. The layout includes the three scenario choices, translucent shield, input wave and highlighted outgoing wave. The two stop states use distinct colours, symbols and captions and have no outgoing wave. Both themes show an Input moderation label and clearly mark the banking requests as synthetic.

| State | Dark | Light |
|---|---|---|
| Request entering | [Dark](dark-step-1.png) | [Light](light-step-1.png) |
| Allowed | [Dark](dark-allowed.png) | [Light](light-allowed.png) |
| Blocked | [Dark](dark-blocked.png) | [Light](light-blocked.png) |
| Unavailable | [Dark](dark-unavailable.png) | [Light](light-unavailable.png) |
| Human-label review | [Dark](dark-step-3.png) | [Light](light-step-3.png) |
| Moderation types in Deep Dive | [Dark](dark-deep-dive.png) | [Light](light-deep-dive.png) |

Additional evidence: [1366 × 768](allowed-1366x768.png), [1920 × 1080](allowed-1920x1080.png), [390 × 844](allowed-390x844.png), and [allowed route with moving signals](allowed-motion.png).

## Pending review

Shield-Light.png is unavailable. The light-theme comparison uses PDF page 9. Supply the optional supplement or explicitly waive it for visual sign-off. Actual service policy categories remain unverified and the scene makes no claims about them. Physical projector rehearsal remains pending.
