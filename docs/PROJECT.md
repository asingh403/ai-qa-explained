# From Transformer Internals to AI Agent Testing

Project: ai-qa-explained
Owner: Ashutosh Singh
Baseline: P0 v1

## Purpose

Deliver a 20-minute presenter-controlled educational experience for
QA engineers, developers and engineering leads.

Participants should understand next-token generation, generated-answer
quality, retrieval evaluation, requirement coverage, moderation and
the workflow of the existing Test Case Generator.

## Source inventory

- ICPROMPT-Master-Prompt.md is the bootstrap brief.
- AI-Testing-Wireframes.pdf contains five dark and five light views.
- Transformer.png and Shield-Light.png were unavailable at discovery.
  Request them before relevant visual sign-off or record an owner waiver.
- asingh403/langchain-testcase-generator-multimodal-rag and
  asingh403/moderation-layer require future read-only verification.
  agent/moderation-layer is a candidate generator branch.
  No revision or material workflow claim is currently verified.

## Product boundaries

Exactly five audience-facing pages with optional Deep Dive overlays.
All presentation data is local, deterministic and synthetic.
Playback has no external asset dependency.

Exclude backend services, authentication, live models, databases,
real moderation, real transactions, production measurements and
modification of existing applications.

Only an explicit final action may open the external demo in an
isolated separate tab.

## Shared example

Initial prompt: Generate test cases for duplicate payment detection.

Reveal the fictional rule after the initial prompt. Within one batch,
reject repeated payment IDs and allow different IDs with the same
amount when other validations pass.

Precondition: accepted PAY-101, INR 500.
Test A: PAY-101, INR 500, reject.
Test B: PAY-102, INR 500, accept.
Restore the precondition independently before each test.

## Audience journey

1. Transformer, four minutes.
   Explain tokens, illustrative IDs, embeddings, positions, causal
   attention, position-wise feed-forward processing, repeated layers,
   output projection, softmax, selection and repeated generation.
   Label simulated quantities. Include Other in normalized probabilities.
   Separate model behaviour from agent orchestration.
   End with "How do we know this test is correct?"

2. Testing, three minutes.
   Compare a valid test, incomplete answer and incorrect same-amount
   rejection. Invite prediction before revealing the rule and verdicts.
   Highlight decisive wording and distinguish deterministic assertions
   from semantic or human review. Variation alone is insufficient
   evidence of a defect.

3. Evaluation, five minutes.
   Separate retrieval, generation and evaluation.
   Ranked relevance is [true, false, true, false, true, true].
   Four relevant cases exist.
   K=3 produces precision 2/3 and recall 2/4.
   K=5 produces precision 3/5 and recall 3/4.
   Test A covers 1/2 behaviours. Adding Test B covers 2/2.
   K changes never change coverage independently.
   Explain evidence support, business correctness and coverage.
   Define denominators and show N/A when undefined.
   Label all illustrative measurements.

4. AI-Shield, three minutes.
   CR-007 v1 adds four simulated prompt policies. Allowed proceeds,
   Prompt Injection blocks, PII Detected illustrates masking before
   continuing, and Unsupported Domain rejects. Clearly label the
   illustrative policies and explain the verified email-blocking rule.
   The payment switch enforces duplicate-payment rules. Preserve human
   label comparisons, recovery and all real failure safeguards.

5. Test Case Generator, five minutes.
   Verify the typed-input path with moderation enabled, retrieval,
   generation, review and Excel export against relevant source revisions.
   Verify Mistral embeddings, MongoDB Atlas and generation configuration
   separately. Check voice, documents and screenshots independently.
   Distinguish pre-generation retrieval from optional post-generation
   KB matching. Assert reranking, tools or autonomy only with evidence.
   Obtain owner confirmation for unsupported implementation claims.
   Finish with a readable test and deliberate demo launch.
   A missing or invalid URL disables launch and offers a local walkthrough.

## Shared functional requirements

FR-01 Five named destinations.
FR-02 Dark and light themes preserving presentation position.
FR-03 Named navigation, theme and fullscreen controls.
FR-04 Previous, Replay, Play/Pause, Deep Dive, progress and Next.
FR-05 Keyboard, pointer and touch operation.
FR-06 Paused initial state and deterministic navigation.
FR-07 Autoplay stops at page boundaries.
FR-08 Deep Dive remains on the current page.
FR-09 Local asset playback.
FR-10 Explicit final external launch only.

## Architecture

Use a static React application with strict TypeScript and Vite.
Use semantic HTML, SVG, CSS custom properties, GSAP and local Lucide
icons. Defer Three.js and React Three Fiber until separately justified.

Use a typed reducer and React Context for page, step, playback,
theme, overlay and scenario state. Keep animation handles outside
per-frame React updates.

Separate the presentation shell, scene host, reusable controls,
individual scenes, fixtures, pure evaluation functions and motion.
Use hash navigation and persist only theme preference.
The HTTPS destination is configured at runtime with Shift+D and kept
in sessionStorage for the presentation tab. The final celebration
offers the deliberate launch action. See [CR-001](phases/CR-001.md).

Use Vitest for unit tests and Playwright for browser journeys.
Approve actual dependencies in the applicable phase.

## Non-functional requirements

Reliable presenter operation, readable projection, usable narrow
layouts, accessible controls, deterministic playback, local assets,
resource cleanup and maintainable phase boundaries.

See design/design-system.md for interaction and visual rules.

## Principal risks

Overcrowded explanations, incorrect simulated claims, animation drift,
coupled evaluation metrics, unverified external workflows, missing
asset rights, projector limitations and demo unavailability.

Mitigate with staged reveals, labelled fixtures, independent tests,
source evidence, licensed assets, fallbacks and rehearsal.

## Release criteria

Complete regression, production build and local static-host checks.
Verify navigation, reload, playback, rapid input, scenario recovery,
both themes, responsive layouts, accessibility, applicable WebGL
fallbacks, external request isolation and console health.

Supply source, lockfile, static build, README, third-party notices,
rehearsal evidence and an Ubuntu/Nginx deployment and rollback guide
for a separate EC2 instance.

Ashutosh confirms presentation duration, visual quality and acceptance.
Deployment remains manual and separately authorized.

Process and approval rules are maintained in ../AGENTS.md.
