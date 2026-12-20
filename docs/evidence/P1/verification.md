# P1 v1 verification

P1 is ready for human review after verification on macOS with Node 26.5.1, npm 11.17.0 and installed Chrome 159.0.8154.112. The production preview ran on loopback.

## Requirements

| Requirement | Result | Evidence |
|---|---|---|
| P1-R01 / P1-T01 | Passed. All five destinations display their headings, labels and progress counts. Unknown hashes canonicalize, reload and browser history restore page starts, in-page steps preserve history, the final action stays disabled and the browser journey loads only local assets. | [Navigation test](../../../tests/e2e/navigation.spec.ts), [registry test](../../../tests/unit/registry.test.ts) |
| P1-R02 / P1-T02 | Passed. Unit coverage visits all 24 positions in both directions. Chrome checks pointer and arrow parity, native Space activation, boundaries, replay and progress. Mobile emulation checks touch activation. | [Reducer test](../../../tests/unit/reducer.test.ts), [playback test](../../../tests/e2e/playback.spec.ts), [touch test](../../../tests/e2e/accessibility.spec.ts) |
| P1-R03 / P1-T03 | Passed. Theme survives reload and storage failure, stays independent from playback and uses the approved colours and three local fonts. Twenty captures show the shell and overlays at the approved sizes. Owner visual review remains pending. | [Theme test](../../../tests/e2e/playback.spec.ts), [screenshot matrix](#visual-matrix) |
| P1-R04 / P1-T04 | Passed. Play and pause respect timing and page boundaries. Replay and navigation invalidate earlier work. Rapid actions reach a valid step. Unit tests reject stale callbacks. | [Playback test](../../../tests/e2e/playback.spec.ts), [motion captures](#motion) |
| P1-R05 / P1-T05 | Passed for the tested Chrome journeys. Deep Dive pauses, takes focus, isolates underlying controls and restores focus on Escape. Fullscreen state, denied-request fallback, reduced motion and mobile menu dismissal were exercised. | [Accessibility test](../../../tests/e2e/accessibility.spec.ts), [contrast checks](#contrast) |

## Engineering checks

| Check | Observed result |
|---|---|
| P1-Q01 | Workspace dependency installation completed with zero reported audit findings. Exact direct versions and resolved dependencies are in [package.json](../../../package.json) and [package-lock.json](../../../package-lock.json). |
| P1-Q02 | Strict TypeScript passed. |
| P1-Q03 | ESLint passed. The resolved ESLint 9 release is deprecated and npm retained it when resolving again with the current TypeScript lint stack. |
| P1-Q04 | 3 Vitest tests passed. |
| P1-Q05 | 9 Playwright tests passed in 27.6 seconds. |
| P1-Q06 | Vite production build passed. The generated JavaScript was 304.47 kB, or 101.09 kB gzip. |
| P1-Q07 | Playwright served and exercised the production build over loopback. |
| P1-Q08 | The recorded presenter navigation journey produced zero unexpected browser console errors or uncaught errors. |
| P1-Q09 | The recorded journey produced zero requests outside the production preview origin. |

## Visual matrix

Observed in both themes. The reference shell hierarchy, active underline, progress, and spacing were present. The inspected captures showed no unintended clipping or overlap. The mobile menu and dialog intentionally cover background content. Scene artwork is scheduled in later phases. No critical or major visual defects were observed in the matrix.

| Page and state | Viewport | Dark | Light |
|---|---|---|---|
| Transformer, step 1 | 1440 × 810 | [Dark](screenshots/transformer-dark-1440x810-step01.png) | [Light](screenshots/transformer-light-1440x810-step01.png) |
| Testing, step 1 | 1440 × 810 | [Dark](screenshots/testing-dark-1440x810-step01.png) | [Light](screenshots/testing-light-1440x810-step01.png) |
| Evaluation, step 3 | 1440 × 810 | [Dark](screenshots/evaluation-dark-1440x810-step03.png) | [Light](screenshots/evaluation-light-1440x810-step03.png) |
| AI-Shield, step 1 | 1440 × 810 | [Dark](screenshots/ai-shield-dark-1440x810-step01.png) | [Light](screenshots/ai-shield-light-1440x810-step01.png) |
| Live demo, completed | 1440 × 810 | [Dark](screenshots/live-demo-dark-1440x810-step06.png) | [Light](screenshots/live-demo-light-1440x810-step06.png) |
| Transformer, step 1 | 1366 × 768 | [Dark](screenshots/transformer-dark-1366x768-step01.png) | [Light](screenshots/transformer-light-1366x768-step01.png) |
| Transformer, step 1 | 1920 × 1080 | [Dark](screenshots/transformer-dark-1920x1080-step01.png) | [Light](screenshots/transformer-light-1920x1080-step01.png) |
| Testing, wrapped title | 390 × 844 | [Dark](screenshots/testing-dark-390x844-step01.png) | [Light](screenshots/testing-light-390x844-step01.png) |
| Transformer, Deep Dive | 1440 × 810 | [Dark](screenshots/deep-dive-dark-1440x810-step01.png) | [Light](screenshots/deep-dive-light-1440x810-step01.png) |
| Transformer, mobile menu open | 390 × 844 | [Dark](screenshots/mobile-menu-dark-390x844-step01.png) | [Light](screenshots/mobile-menu-light-390x844-step01.png) |

## Motion

Transformer in dark at 1440 × 810. Next advanced from step one to step two with a short reveal. Replay restored step one, and Pause stopped scheduled progression. Chrome also checked the reduced-motion equivalent through its media preference.

[Before](motion/playback-before.png) · [During](motion/playback-during.png) · [After](motion/playback-after.png) · [After replay and pause](motion/playback-paused.png)

## Contrast

Calculated from the shell's background, glow and control surface colours. The minimum stable foreground ratios across those surfaces were 10.51:1 dark and 6.09:1 light for secondary text, and 9.56:1 dark and 5.02:1 light for the flow accent used on focus and actions. The inactive progress track against the sampled rail background measured 3.60:1 dark and 3.73:1 light. This is a check of selected shell surfaces in stable states.

## Open review items and deviation

- Human review of both themes remains pending. The physical projector, presenter hardware, broader browser coverage and frame-rate targets remain unverified. The CSS motion and dialog opening were checked through browser captures and reduced-motion emulation.
- npm initially resolved to the parent home-directory package before the workspace manifest existed. The first install updated that pre-existing manifest, lockfile and dependency tree. Subsequent installs and all verification used the workspace package. The previous home-directory state could not be established reliably, so its restoration was left pending.
- The phase document preserves the approved P1 scope in a condensed repository form. The chat draft supplies the longer interaction and review detail.
