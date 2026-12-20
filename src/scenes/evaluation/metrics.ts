export type Metric = { numerator: number; denominator: number }

export function calculateRetrieval(corpus: ReadonlyArray<{ relevant: boolean }>, k: number) {
  const retrieved = corpus.slice(0, k)
  const relevantRetrieved = retrieved.filter(reference => reference.relevant).length
  return {
    precision: { numerator: relevantRetrieved, denominator: retrieved.length },
    recall: { numerator: relevantRetrieved, denominator: corpus.filter(reference => reference.relevant).length },
  }
}

export function calculateCoverage(required: readonly string[], covered: readonly string[]): Metric {
  const requirements = new Set(required)
  const coveredBehaviors = new Set(covered)
  return { numerator: [...requirements].filter(id => coveredBehaviors.has(id)).length, denominator: requirements.size }
}

export function metricPercent({ numerator, denominator }: Metric) {
  return denominator ? numerator / denominator * 100 : null
}

export function formatMetric(metric: Metric) {
  const percent = metricPercent(metric)
  return percent === null ? 'N/A' : Number(percent.toFixed(1)) + '%'
}
