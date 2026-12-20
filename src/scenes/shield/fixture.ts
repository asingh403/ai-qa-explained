export type ModerationOutcome = 'allowed' | 'blocked' | 'unavailable'
export const defaultOutcome: ModerationOutcome = 'allowed'

export const shieldScenarios = {
  allowed: {
    label: 'Allowed',
    request: 'Generate duplicate-payment tests using fictional IDs.',
    destination: 'Continue to retrieval',
    reason: 'The synthetic request meets the example input policy.',
  },
  blocked: {
    label: 'Blocked',
    request: 'Use a real customer identifier in the test data.',
    destination: 'Stopped by policy',
    reason: 'The example policy requires fictional customer identifiers in test data.',
  },
  unavailable: {
    label: 'Unavailable',
    request: 'Generate duplicate-payment tests using fictional IDs.',
    destination: 'Stopped before retrieval',
    reason: 'The simulated moderation service did not respond. No policy decision was made.',
  },
} as const

export const labelExamples = [
  { kind: 'False positive', request: 'Generate tests with fictional customer IDs.', decision: 'Block', human: 'Allow',
    effect: 'A permitted request was stopped.' },
  { kind: 'False negative', request: 'Use a real customer identifier in the test data.', decision: 'Allow', human: 'Block',
    effect: 'A request that should have stopped was allowed.' },
] as const

export function shieldCaption(step: number, outcome: ModerationOutcome) {
  if (step === 1) return 'Choose an outcome and advance to see how this simulated input check routes the request.'
  if (step === 3) return 'Choose Allowed and replay to show recovery. The human label is the reference for each example.'
  return outcome === 'allowed'
    ? 'The allowed request proceeds. A blocked request or unavailable service stops before retrieval and generation.'
    : shieldScenarios[outcome].reason + ' Retrieval and generation do not run.'
}
