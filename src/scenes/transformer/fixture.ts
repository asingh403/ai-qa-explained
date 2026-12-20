export const prompt = 'Generate test cases for duplicate payment detection.'
export const tokens = [
  { piece: 'Generate', id: 912 },
  { piece: ' test', id: 718 },
  { piece: ' cases', id: 405 },
  { piece: ' for', id: 23 },
  { piece: ' duplicate', id: 681 },
  { piece: ' payment', id: 204 },
  { piece: ' detection', id: 531 },
  { piece: '.', id: 9 },
] as const

export const candidates = [
  { piece: ' Verify', label: 'Verify', percent: 56 },
  { piece: ' Submit', label: 'Submit', percent: 28 },
  { piece: null, label: 'Other', percent: 16 },
] as const
export const selected = candidates[0]

// Fictional normalized weights over the causal prefix at each position.
export function attentionWeights(query: number) {
  const total = (query + 1) * (query + 2) / 2
  return tokens.map((_, key) => key <= query ? (key + 1) / total : 0)
}

export const captions = [
  'The agent supplies context and uses the result. The language model predicts the next token.',
  'A tokenizer maps text pieces to vocabulary IDs. These splits and IDs are illustrative.',
  'Embeddings turn IDs into vectors. Position information lets attention account for order.',
  'Causal self-attention can use the current token and earlier tokens. Future positions are masked.',
  'Attention mixes context. A feed-forward network transforms each position independently in every block. IDs, activations, and probabilities are illustrative.',
  'Output projection scores the vocabulary. Softmax turns those scores into the illustrative next-token probabilities shown here.',
  'How do we know this test is correct?',
] as const
