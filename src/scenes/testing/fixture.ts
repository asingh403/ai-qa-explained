export const paymentBaseline = { id: 'PAY-101', amount: 'INR 500' } as const

export const checks = [
  { id: 'PAY-101', amount: 'INR 500', expected: 'Reject', condition: 'Repeated ID' },
  { id: 'PAY-102', amount: 'INR 500', expected: 'Accept', condition: 'New ID, same amount' },
] as const

export const responses = [
  { id: 'supported', verdict: 'Supported', before: 'Reject a ', decisive: 'repeated payment ID', after: '.',
    detail: 'Given accepted PAY-101 (INR 500), submit PAY-101 (INR 500). Expect rejection.',
    reason: 'Matches the rule and gives an input and expected result.' },
  { id: 'incomplete', verdict: 'Incomplete', before: '', decisive: 'Check for duplicate payments', after: '.',
    detail: '', reason: 'Missing the input and expected result.' },
  { id: 'incorrect', verdict: 'Incorrect', before: 'Reject any payment of the ', decisive: 'same amount', after: '.',
    detail: 'Given accepted PAY-101 (INR 500), submit PAY-102 (INR 500). Expect rejection.',
    reason: 'Different IDs can have the same amount.' },
] as const

export const testingCaptions = [
  'Start with one prompt. The payment rule will be revealed after the prediction.',
  'Which answer would you accept? Decide before revealing the rule.',
  'Fictional rule for one batch: reject repeated IDs. Allow a new ID with the same amount if other validations pass.',
  'Different wording alone does not establish a defect. Check the expected result against the rule.',
] as const
