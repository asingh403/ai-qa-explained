import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { attentionWeights, candidates, selected, tokens } from './fixture'
import './transformer.css'

function AgentContext() {
  return <div className="agent-layout" data-stage="agent">
    <div><span className="diagram-eyebrow">Surrounding agent</span><strong>QA workflow</strong><p>Supplies the prompt and uses the generated text.</p></div>
    <ArrowRight aria-hidden="true" />
    <div className="agent-model"><span className="diagram-eyebrow">Language model</span><strong>Next-token prediction</strong><p>Turns the supplied text into a sequence of predictions.</p></div>
  </div>
}

function TokenList({ vectors, connected }: { vectors: boolean; connected: boolean }) {
  return <div className="model-column token-column" data-stage={vectors ? 'embeddings' : 'tokens'}>
    {!connected && <>
      <h2>{vectors ? 'Tokens, IDs & vectors' : 'Tokens → vocabulary IDs'}</h2>
      <p className="diagram-note">{vectors ? 'Illustrative IDs and activations' : 'Illustrative splits and IDs · middle dot marks a space'}</p>
    </>}
    <ol aria-label="Illustrative token pieces and vocabulary IDs">
      {tokens.map(({ piece, id }, index) => <li key={id}>
        <code>{piece.replace(' ', '·')}</code><span>{id}</span>
        {vectors && <svg viewBox="0 0 64 20" width="64" height="20" aria-hidden="true">
          <path d="M 0 10 H 64" stroke="currentColor" opacity=".3" />
          {Array.from({ length: 9 }, (_, offset) => {
            const value = ((index * 11 + offset * 7) % 17) - 8
            return <rect key={offset} x={offset * 7} y={value > 0 ? 10 - value : 10}
              width="4" height={Math.abs(value) + 1} className={offset % 3 === 0 ? 'model-ink' : 'flow-ink'} />
          })}
        </svg>}
      </li>)}
    </ol>
    {connected ? <div className="token-legend" aria-hidden="true"><span>Tokens</span><span>IDs</span><span>Vectors</span></div>
      : vectors && <p className="diagram-note">Position order · 1 through {tokens.length}</p>}
  </div>
}

const rowHeight = 36
const positionY = (index: number) => (index + 0.5) * rowHeight
const positionColumn = tokens.map((_, index) => positionY(index))
const hiddenColumn = Array.from({ length: 15 }, (_, index) => 8 + index * (272 / 14))

function ConnectedNetwork({ full }: { full: boolean }) {
  const attentionEnd = full ? 315 : 607
  const columns = [positionColumn, hiddenColumn, positionColumn]
  const xs = [attentionEnd, 466, 616]
  return <div className="network-column">
    <svg viewBox="0 0 624 288" preserveAspectRatio="none" className="connected-network"
      role="img" aria-label={full
        ? 'Causal attention followed by a feed-forward network applied independently to each position'
        : 'Causal attention connects each query only to the current and earlier token positions'}>
      <g data-stage="attention">
        {tokens.flatMap(({ id }, query) => attentionWeights(query).flatMap((weight, key) => {
          if (!weight) return []
          const start = positionY(key)
          const end = positionY(query)
          return <path key={`${id}-${key}`} data-query={query} data-key={key}
            d={`M 0 ${start} C ${attentionEnd * 0.54} ${start}, ${attentionEnd * 0.43} ${end}, ${attentionEnd} ${end}`}
            className={key % 3 === 0 ? 'model-path' : 'flow-path'}
            opacity={key === query ? 0.84 : 0.23 + weight * 0.35}
            strokeWidth={key === query ? 2 : 0.8} />
        }))}
      </g>
      {full && <g data-stage="blocks">
        {columns.slice(0, -1).flatMap((column, index) => column.flatMap(y => columns[index + 1].map(end =>
          <line key={`${index}-${y}-${end}`} x1={xs[index]} x2={xs[index + 1]} y1={y} y2={end}
            className={index === 0 ? 'model-path' : 'flow-path'} opacity={0.31} strokeWidth={0.8} />)))}
        {hiddenColumn.map(y => <circle key={y} cx={xs[1]} cy={y} r="4.1" className="model-ink" />)}
        {positionColumn.map(y => <circle key={y} cx={xs[2]} cy={y} r="4.6" className="flow-ink" />)}
      </g>}
      {positionColumn.map(y => <circle key={y} cx={attentionEnd} cy={y} r="4.6" className="flow-ink" />)}
    </svg>
    <div className="network-legend" aria-hidden="true">
      <span>Attention</span>{full && <span>Feed-forward</span>}
    </div>
  </div>
}

function Distribution({ append }: { append: boolean }) {
  return <div className="model-column" data-stage="distribution">
    <ul className="distribution" aria-label="Illustrative next-token probabilities">
      {candidates.map(({ label, percent }) => <li key={label} data-selected={append && label === selected.label}>
        <span>{label}</span><strong>{percent}%</strong>
        <div className="probability-track" aria-hidden="true"><span className="probability-fill" style={{ width: percent + '%' }} /></div>
      </li>)}
    </ul>
    <h2 className="network-legend">Next token</h2>
  </div>
}

function ProjectionFlow() {
  return <div className="projection-flow" data-stage="projection" aria-label="How output scores become probabilities" data-reveal>
    <div>
      <strong>Vocabulary scores</strong>
      <span>Output projection assigns a score to each token.</span>
    </div>
    <ArrowRight aria-hidden="true" />
    <div className="softmax">
      <strong>Softmax</strong>
      <span>Normalize scores into probabilities.</span>
    </div>
    <ArrowRight aria-hidden="true" />
    <div>
      <strong>Next-token probabilities</strong>
      <span>Other groups the remaining tokens.</span>
    </div>
  </div>
}

function GenerationCycle() {
  return <div className="generation-cycle" data-stage="cycle" data-reveal>
    <div className="extended-context">
      <strong>Context for the next prediction</strong>
      <div className="context-tokens" aria-label="Original tokens followed by the sampled token Verify">
        {tokens.map(({ id, piece }) => <code key={id}>{piece.trim()}</code>)}
        <code className="appended-token">{selected.label}</code>
      </div>
    </div>
    <div className="cycle-return">
      <RotateCcw size={24} aria-hidden="true" />
      <strong>Back through the model</strong>
      <span>Predict the next token</span>
    </div>
  </div>
}

export function TransformerScene({ step, revision }: { step: number; revision: number }) {
  const content = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    if (!revision || reduced || !content.current) return
    const reveal = content.current.querySelectorAll('[data-reveal]')
    const animation = gsap.context(() => {
      const timeline = gsap.timeline()
      timeline.from(reveal.length ? reveal : content.current, { opacity: 0.45, y: 8, duration: 0.48, ease: 'power2.out' })
      if (step === 6) {
        timeline.from('.projection-flow > *', { opacity: 0.35, x: -8, duration: 0.24, stagger: 0.12 }, 0)
        timeline.from('.probability-fill', { scaleX: 0, transformOrigin: 'left center', duration: 0.44 }, 0.62)
      }
      if (step === 7) {
        timeline.from('.appended-token', { opacity: 0, y: -14, duration: 0.35 }, 0.18)
        timeline.from('.cycle-return', { opacity: 0.25, x: -10, duration: 0.38 }, 0.52)
        timeline.from('.cycle-return svg', { rotation: -110, transformOrigin: 'center', duration: 0.4 }, 0.52)
      }
    }, content.current)
    return () => animation.revert()
  }, [revision, reduced, step])

  const append = step === 7
  return <div className="transformer-scene" ref={content}>
    {step === 1 ? <AgentContext /> : <div className="model-pipeline" data-step={step}>
      <div className="token-lane" data-reveal={step <= 3 ? true : undefined}>
        <TokenList vectors={step >= 3} connected={step >= 4} />
      </div>
      {step >= 4 && <div data-reveal={step === 4 || step === 5 ? true : undefined}>
        <ConnectedNetwork full={step >= 5} />
      </div>}
      {step >= 5 && <div data-reveal={step === 5 ? true : undefined}><Distribution append={append} /></div>}
    </div>}
    {step === 6 && <ProjectionFlow />}
    {append && <GenerationCycle />}
  </div>
}
