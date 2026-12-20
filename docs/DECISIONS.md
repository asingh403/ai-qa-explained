# Project decisions

Baseline: P0 v1

Entries below represent decisions included in the approved baseline.
They do not authorize implementation outside the phase protocol.

| ID | Decision | Rationale and alternatives |
|---|---|---|
| D-001 | Five-page static presentation | Matches the educational journey without a backend or additional routes. |
| D-002 | React, strict TypeScript and Vite | Supports typed state, reusable views and static delivery. A full-stack framework is unnecessary. |
| D-003 | Semantic HTML and SVG first | Matches the reference compositions with predictable rendering and readable fallbacks. |
| D-004 | GSAP as the primary timeline | Provides coordinated sequencing and playback control without competing animation libraries. |
| D-005 | Defer Three.js and React Three Fiber | Add only where genuine spatial depth earns the runtime and verification cost. |
| D-006 | React Context and typed reducer | The bounded presentation state does not justify an external store. |
| D-007 | Local synthetic fixtures and pure metrics | Enables repeatable demonstrations and independently testable calculations. |
| D-008 | Illustrative tokenizer mapping | Avoids presenting unverified vocabulary IDs as measured output. |
| D-009 | Hash navigation and theme-only persistence | Simplifies static hosting and predictable presentation startup. |
| D-010 | Build-time VITE_DEMO_URL | Public HTTPS destination is isolated from source logic. Changing it requires rebuilding. |
| D-011 | Vitest and Playwright | Covers calculations, state transitions, presenter journeys and visual evidence. |
| D-012 | Local licensed assets | Supports presentation without remote asset dependencies. |
| D-013 | Both local governance skills included | Provides repeatable checks with manual fallback and no additional authority. |
| D-014 | SVG-first motion with reduced-motion equivalents | Preserves explanation across projector and accessibility constraints. |

## P1 v1 decisions

| ID | Decision | Rationale |
|---|---|---|
| D-015 | One typed scene registry | Keeps navigation, headings and progress in sync. |
| D-016 | One-based steps | Matches visible progress. |
| D-017 | Five hash destinations | Supports static deep links. |
| D-018 | Shared placeholder renderer | Exercises all positions before individual scenes. |
| D-019 | Three-second placeholder playback interval | Makes P1 playback repeatable. |
| D-020 | Native dialog and fullscreen APIs | Uses browser semantics and handles fullscreen failure. |
| D-021 | Compact navigation below 768 px | Fits the five destinations on narrow screens. |
| D-022 | Persist only ai-qa-explained.theme | Restores preference while keeping startup predictable. |
| D-023 | Final launch unavailable in P1 | Keeps external integration in P6. |
| D-024 | Chromium-based P1 verification | Uses installed Chrome for presenter journeys. |
| D-025 | Local licensed fonts and an original SVG mark | Keeps presentation assets local. |

## CR-001 v1 decisions

| ID | Decision | Rationale |
|---|---|---|
| D-026 | Replace the direct final launch with Finish presentation and an explicit launch inside the celebration. | Keeps the celebration and companion visit separate while preserving Generator 6/6. |
| D-027 | Use sessionStorage for the HTTPS destination, configured with Shift+D. Accept private EC2 IPv4 when the presenter's browser can reach it. Supersedes the P6 build-time URL. | Supports EC2 address changes within the tab without a rebuild. |
| D-028 | Use local canvas-confetti with a bounded lifetime, native dialogs and GSAP content motion. | Supports paired bursts and reduced-motion fallback with existing modal behavior. |

## Deferred decisions

- Broader browser coverage at P7. P1 package versions are in the lockfile.
- Any 3D dependency and associated fallback.
- Source-backed moderation categories at P5.
- Generator branch, revision, supported workflow and demo URL at P6.
- Final presenter hardware and deployment environment at P7.

## Change control

For a material change, record the decision ID, applicable phase and
revision, owner authorization, rationale, alternatives, affected
requirements, regression implications and rollback.

Preserve earlier entries. Mark replaced decisions as superseded and
link their replacements. Never fabricate an approval or result.
