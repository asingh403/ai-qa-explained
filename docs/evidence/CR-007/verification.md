# CR-007 v1 verification — 2026-12-20

Local Chrome checks used a separate test copy to preserve previous phase evidence. Owner acceptance is pending.

| State | Dark | Light |
|---|---|---|
| Hotspot and tooltip | [Dark](dark-hotspot.png) | [Light](light-hotspot.png) |
| Explorer | [Dark](dark-overlay.png) | [Light](light-overlay.png) |
| Allowed | [Dark](dark-allowed.png) | [Light](light-allowed.png) |
| Prompt Injection | [Dark](dark-prompt-injection.png) | [Light](light-prompt-injection.png) |
| PII before | [Dark](dark-before.png) | [Light](light-before.png) |
| PII masked | [Dark](dark-pii-detected.png) | [Light](light-pii-detected.png) |
| Unsupported Domain | [Dark](dark-unsupported-domain.png) | [Light](light-unsupported-domain.png) |
| Human labels | [Dark](dark-review.png) | [Light](light-review.png) |

## Results

- TC01–04 passed. Hotspot, tooltip, ripple, modal and four choices verified.
- TC05–12 passed. Checked decisions, automatic playback, captions, outgoing visibility and removal of the service failure scenario. Motion evidence shows [collision](Prompt.png), [masking before release](dark-passing.png) and [deflection](Unsupported.png).
- TC13–16 passed. Escape, close, outside click, focus restoration, Enter, Space, fullscreen, both themes and [mobile touch](mobile.png) checked. The mobile close button stays visible while scrolling.
- TC17–19 passed. Rapid switching cleared previous streams. The explorer held the in-progress PII animation and playback for longer than the eight-second autoplay interval. Both resumed on dismissal.
- TC20–21 passed. Build, lint, 11 unit tests and the 42-test browser suite passed. After refining the step 1 and 3 instructions and adding the pause test, build, lint, unit tests and all seven Shield tests passed again. Seven viewport sizes covered.
- TC22 verified by scope inspection. No changes to the moderation service or its error handling. No live requests. PII masking and unsupported-domain rejection are illustrative.

The written brief and existing Slide 4 composition guided review because the separate storyboard was missing. Browser checks do not establish physical projector visibility or production policy behaviour.
