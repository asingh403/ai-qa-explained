# P3 v1 verification

Build and strict TypeScript passed, lint passed, six unit tests passed and 13 Chrome browser cases passed. Four browser cases cover P3 and nine cover selected P1/P2 regressions. Historical P1 visual captures were preserved.

| Requirement | Observed result |
|---|---|
| P3-R01 / P3-T01 | The single signal splits into three neutral numbered branches. Verdicts, outcome colours, and the rule first appear at 3/4. Deep Dive avoids spoilers before the reveal. Previous and Replay restore the expected state, and reduced motion shows the same end states. |
| P3-R02 / P3-T02 | The repeated-ID test, incomplete check and same-amount rejection produce the intended verdicts. Step 4 shows both deterministic assertions and the semantic review prompt. The viewport checks found no horizontal overflow, and the desktop reveal fits without scrolling. The Testing browser journeys made zero external requests and reported zero uncaught errors. |

[Test source](../../../tests/e2e/testing.spec.ts)

## Wireframe comparison

Inspected PDF page 2 beside the dark reveal and page 7 beside the light reveal. The 3/4 state uses the reference layout: prompt bubble and run count at left, three tapered and textured paths in the middle, and aligned check, alert and cross icons beside the three right-hand verdicts. The scene adds concrete inputs, underlines the decisive wording and uses the caption for the complete fictional rule. On mobile the composition reflows with vertical scrolling.

| State | Dark | Light |
|---|---|---|
| 1/4 · Prompt signal | [Dark](dark-step-1.png) | [Light](light-step-1.png) |
| 2/4 · Neutral prediction | [Dark](dark-step-2.png) | [Light](light-step-2.png) |
| 3/4 · Verdict reveal | [Dark](dark-step-3.png) | [Light](light-step-3.png) |
| 4/4 · Assertions and semantic review | [Dark](dark-step-4.png) | [Light](light-step-4.png) |

- Reveal at additional sizes: [1366 × 768](step-3-1366x768.png), [1920 × 1080](step-3-1920x1080.png), [390 × 844](step-3-390x844.png).
- Motion: [before](motion-before.png), [during](motion-during.png), [after](motion-after.png).

Human acceptance and physical projector rehearsal remain pending.

## Motion improvement

The branch reveal now draws over 1.2 seconds per path with a short stagger. While Play is active, a signal loops along each active branch. Testing holds each autoplay step for eight seconds. Pause stops the signals and retains the playback position. Reduced motion keeps the timed step progression and suppresses the animated signals.

Build, lint and six unit tests passed after the adjustment. Seven targeted Chrome cases passed, including the continuous signal test and regression coverage for the existing playback cadence on other pages. The new check observed a signal moving, the SVG clock passing one loop, a frozen clock on Pause and step progression with reduced motion.

[Testing while playing](slower-signals-playing.png) · [Testing while paused](slower-signals-paused.png)
