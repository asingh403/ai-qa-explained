# CR-006 v1 verification

- CR6-01. Inspected Chrome's [16px](tab-16.png) and [32px](tab-32.png) rendered icons from an isolated test profile. Both show the cyan four-node mark on a dark rounded tile.
- CR6-02. The production HTML links both assets with relative URLs. Chrome decoded both files and selected the local ICO for the Transformer route. The ICO includes 16, 32, 48 and 64px images. No external service is required.
- CR6-03. Build, lint, 10 unit tests and 40 browser tests passed, including the navigation console check and new favicon decoding test.

Verification used local headless Chrome. No deployment or other browser testing. Owner review pending.
