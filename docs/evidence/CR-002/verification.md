# CR-002 v1 verification — 2026-12-19

Owner review pending. The local Chrome run used an isolated copy of the build and tests to preserve previous phase screenshots. The external demo was mocked.

| Check | Result |
|---|---|
| UX-T01,04 · UX-01–02,05–07 | Passed all 336 layout states across 24 steps, two themes and seven specified viewport sizes. Desktop heading, caption, footer and primary action right edge stayed within 2px. No horizontal overflow or desktop scroll reported. |
| UX-T02 · UX-08–14 | Passed navigation, history, mobile page scroll reset, replay, fullscreen, keyboard and focus checks. |
| UX-T03 · UX-03–07 | Captured all 24 steps at 1440×810 and five final states at 390×844 per theme in [before](before/) and [after](after/). Compared representative diagrams to pages 1–10 of AI-Testing-Wireframes.pdf. |
| UX-T05 · UX-05,11 | Passed motion, rapid input, autoplay boundaries and reduced motion. [Generator in progress](motion/motion-during.png) and [settled at QA review](motion/motion-settled.png). |
| UX-T06 · UX-04,09,14 | Passed visible 44px control checks and theme token contrast on background, glow and surface. These checks do not certify every composited pixel or assistive technology. |
| UX-T07 · UX-10,14 | Passed modal focus, [mobile validation](config-mobile.png), private IPv4 persistence, explicit launch and celebration. [Dark](celebration-dark.png) and [light](celebration-light.png). |
| UX-T08 | Build and lint passed, 10 unit and 39 Chrome tests passed. After removing the backdrop animation in reduced motion, build, lint, unit tests and all six closing tests passed again. |

## Visual findings

Major desktop overflow affected AI-Shield by 20px at 1440×810 and Evaluation by 13px at 1366×768. At 1280×720 the maximum excess was 47px on Evaluation, 25px on Testing and 23px on AI-Shield. Corrected in both themes. Narrow layouts permit vertical scroll.

The primary compositions retain the Transformer pipeline, three Testing paths, Evaluation rings, central shield and six-stage Generator. The approved Generator label, page count, stronger buttons and separate finish action differ from the original wireframe. Final-Slide.pdf remains pending separately under CR-001.

Review navigation and caption stability, diagram readability on the actual projector, the pace of the signals, and mobile dialogs. Physical projector and live EC2 connectivity were not tested.
