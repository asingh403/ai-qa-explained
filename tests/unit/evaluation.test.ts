import { expect, test } from 'vitest'
import { rankedCases, requiredBehaviors } from '../../src/scenes/evaluation/fixture'
import { calculateCoverage, calculateRetrieval, formatMetric } from '../../src/scenes/evaluation/metrics'

test('P4-T01 precision and recall use distinct denominators', () => {
  expect(rankedCases.map(item => item.relevant)).toEqual([true, false, true, false, true, true])
  const atThree = calculateRetrieval(rankedCases, 3)
  expect(atThree.precision).toEqual({ numerator: 2, denominator: 3 })
  expect(atThree.recall).toEqual({ numerator: 2, denominator: 4 })
  const atFive = calculateRetrieval(rankedCases, 5)
  expect(atFive.precision).toEqual({ numerator: 3, denominator: 5 })
  expect(atFive.recall).toEqual({ numerator: 3, denominator: 4 })
  expect(formatMetric(atThree.precision)).toBe('66.7%')
})

test('P4-T01 undefined denominators show N/A', () => {
  const empty = calculateRetrieval([], 3)
  expect(formatMetric(empty.precision)).toBe('N/A')
  expect(formatMetric(empty.recall)).toBe('N/A')
  expect(formatMetric(calculateCoverage([], []))).toBe('N/A')
  expect(formatMetric(calculateRetrieval([{ relevant: false }], 3).precision)).toBe('0%')
})

test('P4-T02 coverage counts unique required behaviors only', () => {
  expect(formatMetric(calculateCoverage(requiredBehaviors, ['PAY-101', 'PAY-101', 'other']))).toBe('50%')
  expect(formatMetric(calculateCoverage(requiredBehaviors, ['PAY-101', 'PAY-102']))).toBe('100%')
})
