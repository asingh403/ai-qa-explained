import { useLayoutEffect, useRef } from 'react'
import { ArrowRight, Check, Minus } from 'lucide-react'
import gsap from 'gsap'
import { usePresentation } from '../../presentation/usePresentation'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { checks, paymentBaseline } from '../testing/fixture'
import { rankedCases, requiredBehaviors, type RetrievalK } from './fixture'
import { calculateCoverage, calculateRetrieval, formatMetric, metricPercent, type Metric } from './metrics'
import './evaluation.css'

function RetrievalControl() {
  const { state, dispatch } = usePresentation()
  return <div className="retrieval-control" role="group" aria-label="Number of retrieved cases">
    <span>Retrieved cases</span>
    {([3, 5] as const).map(k => <button key={k} type="button" aria-pressed={k === state.retrievalK}
      onClick={() => dispatch({ type: 'retrieval-k', k })}>K={k}</button>)}
  </div>
}

function RankedRetrieval({ k }: { k: RetrievalK }) {
  return <div className="ranked-retrieval" data-stage="retrieval">
    <div className="eval-intro"><h2>Ranked reference cases</h2><p>Four of the six judged cases are relevant to duplicate payment detection.</p></div>
    <ol className="ranked-cases" aria-label="Ranked references">
      {rankedCases.map(({ id, title, relevant }, index) => {
        const included = index < k
        return <li key={id} data-included={included} data-relevant={relevant}>
          <span className="case-rank">{String(index + 1).padStart(2, '0')}</span>
          <strong>{title}</strong><span className="case-id">{id}</span>
          <span className="case-relevance">{relevant ? <Check size={16} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
            {relevant ? 'Relevant' : 'Irrelevant'}
          </span>
          <span className="case-membership">{included ? 'Retrieved' : 'Outside top K'}</span>
        </li>
      })}
    </ol>
  </div>
}

function DraftGeneration({ k }: { k: RetrievalK }) {
  const test = checks[0]
  return <div className="draft-generation" data-stage="generation">
    <div className="draft-source">
      <span className="eval-overline">Input to generation</span>
      <h2>Top {k} ranked references</h2>
      <div className="case-chips">{rankedCases.slice(0, k).map(reference => <code key={reference.id}>{reference.id}</code>)}</div>
    </div>
    <ArrowRight size={30} aria-hidden="true" />
    <div className="draft-result">
      <span className="eval-overline">Generated draft · Test A</span>
      <h2>{test.condition}</h2>
      <p>Given accepted <code>{paymentBaseline.id}</code> ({paymentBaseline.amount}), submit <code>{test.id}</code> again.</p>
      <p><strong>Expected:</strong> {test.expected}.</p>
    </div>
  </div>
}

function MetricRing({ title, metric, tone, description }: {
  title: string; metric: Metric; tone: 'precision' | 'recall' | 'coverage'; description: string
}) {
  const amount = metricPercent(metric)
  const active = amount === null ? 0 : Math.round(amount)
  return <figure className="eval-metric" data-metric={tone} aria-label={title}>
    <div className="eval-ring">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        {Array.from({ length: 100 }, (_, index) => <line key={index} x1="100" y1="8" x2="100" y2="16"
          transform={`rotate(${index * 3.6} 100 100)`}
          className="eval-ring-segment" data-active={index < active} />)}
      </svg>
      <div className="ring-label"><strong>{formatMetric(metric)}</strong><span>{title}</span></div>
    </div>
    <figcaption><strong>{amount === null ? 'N/A' : metric.numerator + '/' + metric.denominator}</strong> {description}</figcaption>
  </figure>
}

function ClaimReview() {
  const [repeated, newId] = checks
  const repeatedEvidence = rankedCases[0]
  const newIdEvidence = rankedCases[2]
  return <section className="claim-review" aria-labelledby="claim-review-title">
    <h2 id="claim-review-title">Claim-to-evidence review</h2>
    <div className="claim-pair">
      <div><strong>Test A · {repeated.id} · {repeated.amount} → {repeated.expected}</strong>
        <p><code>{repeatedEvidence.id}</code> supports rejecting an already accepted ID within the same batch.</p></div>
      <div className="new-check"><strong>Test B · {newId.id} · {newId.amount} → {newId.expected}</strong>
        <p><code>{newIdEvidence.id}</code> supports accepting a new ID at the same amount when other checks pass.</p></div>
    </div>
    <p className="evaluation-distinction">Relevance asks whether a reference is useful. Evidence support asks whether it backs a claim. Business correctness checks the fictional rule. Coverage counts the required behaviors tested.</p>
  </section>
}

function EvaluationResults({ k, improved }: { k: RetrievalK; improved: boolean }) {
  const { precision, recall } = calculateRetrieval(rankedCases, k)
  const coverage = calculateCoverage(requiredBehaviors, (improved ? checks : checks.slice(0, 1)).map(check => check.id))
  return <div className="evaluation-results" data-stage={improved ? 'improve' : 'evaluate'}>
    <div className="eval-rings" aria-live="polite">
      <MetricRing title={'Precision@' + k} metric={precision} tone="precision" description="retrieved cases were relevant." />
      <MetricRing title={'Recall@' + k} metric={recall} tone="recall" description="relevant cases were retrieved." />
      <MetricRing title="Rule coverage" metric={coverage} tone="coverage" description="required behaviors were tested." />
    </div>
    {improved && <ClaimReview />}
  </div>
}

export function EvaluationScene() {
  const { state } = usePresentation()
  const { step, revision, retrievalK: k } = state
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const element = root.current
    if (reduced || !element) return
    const animation = gsap.context(() => {
      if (step === 1) gsap.from('.ranked-cases li', { opacity: 0.35, x: -12, stagger: 0.09, duration: 0.44 })
      if (step === 2) gsap.from('.draft-result', { opacity: 0.35, x: -12, duration: 0.48 })
      if (step === 3) gsap.from('.eval-ring-segment[data-active="true"]', { opacity: 0.18, stagger: 0.005, duration: 0.26 })
      if (step === 4) {
        gsap.from('.claim-review', { opacity: 0.45, y: 7, duration: 0.48 })
        gsap.from('[data-metric="coverage"] .eval-ring-segment[data-active="true"]:nth-child(n+51)', {
          opacity: 0.16, stagger: 0.009, duration: 0.32,
        })
      }
    }, element)
    return () => animation.revert()
  }, [step, revision, reduced])

  return <div className="evaluation-scene" data-step={step} ref={root}>
    <div className="evaluation-toolbar"><span>Illustrative fixture</span><RetrievalControl /></div>
    {step === 1 ? <RankedRetrieval k={k} /> : step === 2 ? <DraftGeneration k={k} />
      : <EvaluationResults k={k} improved={step === 4} />}
  </div>
}
