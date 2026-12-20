import { checks } from '../testing/fixture'

export type RetrievalK = 3 | 5
export const defaultK: RetrievalK = 5

export const rankedCases = [
  { id: 'KB-01', title: 'Repeated ID within one batch', relevant: true, evidence: 'Reject an ID already accepted in this batch.' },
  { id: 'KB-02', title: 'Monthly statement formatting', relevant: false, evidence: 'Defines statement columns.' },
  { id: 'KB-03', title: 'Same amount with a new ID', relevant: true, evidence: 'Allow another payment of the same amount with a new ID if other validations pass.' },
  { id: 'KB-04', title: 'Beneficiary address update', relevant: false, evidence: 'Defines address field checks.' },
  { id: 'KB-05', title: 'Payment batch validation scope', relevant: true, evidence: 'Duplicate IDs are checked within one batch.' },
  { id: 'KB-06', title: 'Previously accepted payment fixture', relevant: true, evidence: 'Start the test with PAY-101 already accepted.' },
] as const

export const requiredBehaviors = checks.map(check => check.id)

export const evaluationRule = 'Example rule • Reject a repeated payment ID. Allow a new ID for the same amount if other validations pass.'
export const evaluationCaptions = [
  'Retrieval: select K to see which ranked references enter the model’s context.',
  'Generation: the draft covers the repeated ID. Which required behavior is missing?',
  'Evaluation: useful references were retrieved, but the draft still missed the valid payment with a new ID.',
  'Test B completes rule coverage. Adding the test leaves the selected retrieval results unchanged.',
] as const
