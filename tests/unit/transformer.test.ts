import { expect, test } from 'vitest'
import { attentionWeights, candidates, prompt, selected, tokens } from '../../src/scenes/transformer/fixture'

test('P2-T02 illustrative token pieces reconstruct the banking prompt', () => {
  expect(tokens.map(token => token.piece).join('')).toBe(prompt)
  expect(new Set(tokens.map(token => token.id)).size).toBe(tokens.length)
})

test('P2-T02 attention assigns zero weight to every future position', () => {
  tokens.forEach((_, query) => {
    const weights = attentionWeights(query)
    expect(weights.slice(query + 1)).toEqual(Array(tokens.length - query - 1).fill(0))
    expect(weights.reduce((sum, weight) => sum + weight, 0)).toBeCloseTo(1)
  })
})

test('P2-T02 probabilities include Other and selection appends a specific token', () => {
  expect(candidates.reduce((sum, item) => sum + item.percent, 0)).toBe(100)
  expect(candidates.find(item => item.label === 'Other')?.piece).toBeNull()
  expect(prompt + selected.piece).toBe(prompt + ' Verify')
})
