# CR-004 v1 typography verification

## T1 — Local assets

The three Latin variable WOFF2 files total 104,268 bytes. Google Fonts supplied the same file for each requested weight within a family. Each font ships with its original OFL text. See [notices](../../../THIRD_PARTY_NOTICES.md). Chrome reported local HTTP 200 or cached 304 responses for all three assets. The production CSS and JS contain no Google Fonts runtime URLs. The presentation still requires its existing local or hosted app assets.

## T2 — Typography

[Slide captures](slides/) cover 25 steps in both themes at 1440×810 plus the last step of each slide at 390×844. Reviewed representative states of all five slides in both themes, including narrow layouts. Popup samples show the [dark](celebration-dark.png) and [light](celebration-light.png) celebration.

A temporary Chrome comparison loaded the previous and current production styles at seven viewport sizes. Checked selected visible text elements in all 175 step and viewport combinations. The first comparison exposed enlarged Evaluation IDs and an extra line at 1024px. Restored the original 13px monospace size for draft reference IDs and repeated the comparison including inline code. No measured size changes, horizontal text overflow or increases in estimated line counts remained. Natural line breaks may differ between typefaces.

## T3 — Regression

Build, lint and all 10 unit tests passed. The final layout matrix passed in both themes across 350 states. The presentation logic, layout rules, colours, animations and dependencies are unchanged. Results are for local Chrome. Physical projector review remains separate.

The final complete Playwright run passed all 39 tests. In isolated runs Chrome requested the missing /favicon.ico, causing the navigation console-error assertion to fail. Diagnostic logging identified the favicon 404 and confirmed successful font responses. The favicon and the error assertion were left unchanged.
