import { useId, useLayoutEffect, useRef } from 'react'
import { BrainCircuit, Link2, FileSpreadsheet, ListFilter, FileText, ShieldCheck } from 'lucide-react'
import gsap from 'gsap'
import { usePresentation } from '../../presentation/usePresentation'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { paymentBaseline, checks } from '../testing/fixture'
import './demo.css'

// Local silhouettes based on the supplied Generator artwork.
function MistralMark({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 70 70" fill="currentColor" aria-hidden="true">
    <path d="M0 50h10V10h10v10h10v10h10V20h10V10h10v40h10v10H40V50h10V30H40v10H30V30H20v20h10v10H0Z" />
  </svg>
}

function MongoLeaf({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
    <path d="M24 0C23 5 13 10 13 23c0 10 5 16 10 19l1-23 1 23c6-4 10-10 10-19C35 10 26 5 24 0Z" />
    <path d="M23 41h2l.6 6h-2Z" />
  </svg>
}

const nodes = [
  { name: 'Typed input', detail: 'Banking requirement', tone: 'flow', Icon: FileText },
  { name: 'AI-Shield', detail: 'Input moderation', tone: 'success', Icon: ShieldCheck },
  { name: 'LangChain', detail: 'AI orchestration', tone: 'flow', Icon: Link2 },
  { name: 'Mistral', detail: 'Embeddings', tone: 'warning', Icon: MistralMark },
  { name: 'MongoDB Atlas', detail: 'Vector search', tone: 'success', Icon: MongoLeaf },
  { name: 'Language model', detail: 'Draft test cases', tone: 'model', Icon: BrainCircuit },
  { name: 'QA review', detail: 'Excel export', tone: 'success', Icon: FileSpreadsheet },
] as const

function WorkflowLink({ upward, tone }: { upward: boolean; tone: string }) {
  const clipId = useId()
  const start = upward ? 73 : 9
  const end = upward ? 9 : 73
  const motionPath = `M 0 ${start} C 47 ${start} 57 ${end} 100 ${end}`
  return <svg className="workflow-link" data-tone={tone} viewBox="0 0 100 82"
    preserveAspectRatio="none" aria-hidden="true">
    <defs><clipPath id={clipId}>
      <rect className="workflow-link-reveal" x="-4" y="-4" width="108" height="90" />
    </clipPath></defs>
    <g clipPath={`url(#${clipId})`}>
      <path className="workflow-link-glow" d={motionPath} />
      <path className="workflow-link-line" d={motionPath} />
      <path className="workflow-pulse" pathLength="100" d={motionPath} />
      {Array.from({ length: 26 }, (_, index) => {
        const position = (index + 1) / 27
        const segment = 1 - position
        const x = 3 * segment * segment * position * 47 + 3 * segment * position * position * 57 + position ** 3 * 100
        const y = start + (end - start) * position * position * (3 - 2 * position)
        return <circle key={position} cx={x} cy={y + Math.sin(index * 7.8) * 4} r={0.7 + index % 4 * 0.48} />
      })}
    </g>
  </svg>
}

function ExampleCase() {
  return <section className="demo-example" aria-labelledby="demo-example-title">
    <div><h2 id="demo-example-title">Example test · Duplicate payment ID</h2>
      <p>Before each run, reset to accepted <strong>{paymentBaseline.id}</strong> · {paymentBaseline.amount}.</p>
    </div>
    <div className="demo-example-rows">
      {checks.map(check => <div key={check.id}><code>{check.id} · {check.amount}</code><strong>Expect {check.expected.toLowerCase()}</strong></div>)}
    </div>
  </section>
}

const hopSeconds = 0.4
const revealSeconds = 0.10
const bubbleTraversalSeconds = 2.8

function streamBubbles(link: SVGSVGElement) {
  const path = link.querySelector<SVGPathElement>('.workflow-link-line')!
  const reveal = link.querySelector<SVGRectElement>('.workflow-link-reveal')!
  const length = path.getTotalLength()
  const samples = Array.from({ length: 101 }, (_, i) => path.getPointAtLength(length * i / 100))
  const bubbles = Array.from(link.querySelectorAll('circle'), (circle, index) => ({
    circle, x: circle.cx.baseVal.value, y: circle.cy.baseVal.value,
    drift: Math.sin(index * 7.8) * 1.4,
  }))
  // Translate the original dots along the existing curve without changing its geometry.
  return (phase: number) => {
    const front = reveal.x.baseVal.value + reveal.width.baseVal.value
    bubbles.forEach(({ circle, x, y, drift }, index) => {
      const position = ((phase + index / bubbles.length) % 1) * 100
      const i = Math.floor(position)
      const dx = gsap.utils.interpolate(samples[i].x, samples[i + 1].x, position - i) - x
      const dy = gsap.utils.interpolate(samples[i].y, samples[i + 1].y, position - i) + drift - y
      circle.style.visibility = x + dx <= front ? 'visible' : 'hidden'
      circle.style.transform = `translate(${dx}px, ${dy}px)`
    })
  }
}

export function DemoScene() {
  const { state, dispatch } = usePresentation()
  const { step, revision } = state
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const scene = root.current
    const ready = () => dispatch({ type: 'demo-ready', revision })
    if (reduced) {
      if (step === nodes.length) ready()
      return
    }
    if (!scene) return
    const animation = gsap.context(() => {
      const timeline = gsap.timeline()
      if (step > 1) {
        // Keep the rails fixed. Only the bubbles follow the reveal front.
        gsap.set('.workflow-connector.is-current .workflow-link > g', { clipPath: 'none' })
        const pulse = '.workflow-connector.is-current .workflow-pulse'
        gsap.set(pulse, { strokeDasharray: '0.01 110' })
        timeline.fromTo('.workflow-connector.is-current .workflow-link-reveal',
          { attr: { width: 0 } }, { attr: { width: 108 }, duration: hopSeconds, ease: 'none' })
        timeline.fromTo(pulse,
          { strokeDashoffset: 0 }, { strokeDashoffset: -100, duration: hopSeconds, ease: 'none' }, 0)
      }
      timeline.from('.workflow-node[aria-current="step"]', { opacity: 0, y: 6, duration: revealSeconds })
      if (step === nodes.length) {
        timeline.from('.demo-example', { opacity: 0, y: 6, duration: 0.46 })
        timeline.eventCallback('onComplete', ready)
      }
    }, scene)
    return () => animation.revert()
  }, [step, revision, reduced, dispatch])

  // Keep ambient motion independent of the finite timeline that enables Finish.
  useLayoutEffect(() => {
    const scene = root.current
    if (!scene || reduced || step < 2) return
    const links = Array.from(scene.querySelectorAll<SVGSVGElement>('.workflow-link'))
    const streams = links.map(streamBubbles)
    const icons = Array.from(scene.querySelectorAll<SVGSVGElement>('.workflow-node svg'))
    const connectedAt = gsap.ticker.time + hopSeconds + revealSeconds
    function update(time: number) {
      // A shared clock keeps earlier hops in phase as new steps are revealed.
      streams.forEach((draw, index) => draw(time / bubbleTraversalSeconds + index * 0.13))
      icons.forEach((icon, index) => {
        if (time < connectedAt && (step === 2 || index === step - 1)) return
        icon.style.opacity = String(0.88 + 0.12 * Math.cos(Math.PI * (time - index * 0.16)))
      })
    }
    update(gsap.ticker.time)
    gsap.ticker.add(update)
    return () => {
      gsap.ticker.remove(update)
      icons.forEach(icon => icon.style.removeProperty('opacity'))
      links.forEach(link => link.querySelectorAll('circle').forEach(dot => {
        dot.style.removeProperty('transform')
        dot.style.removeProperty('visibility')
      }))
    }
  }, [step, revision, reduced])

  return <div className="demo-scene" ref={root} data-step={step}>
    <ol className="workflow-nodes" aria-label="Verified source workflow">
      {nodes.map(({ name, detail, tone, Icon }, index) => <li key={name} className="workflow-position" data-tone={tone}>
        <div className="workflow-node" data-revealed={index < step} aria-current={index === step - 1 ? 'step' : undefined}>
          {index < step ? <>
            <Icon size={42} strokeWidth={1.5} aria-hidden="true" />
            <h2>{name}</h2><span>{detail}</span>
          </> : <span className="workflow-node-pending" aria-hidden="true" />}
        </div>
        {index > 0 && index < step && <div className={'workflow-connector' + (index === step - 1 ? ' is-current' : '')}>
          <WorkflowLink upward={index % 2 === 0} tone={tone} />
        </div>}
      </li>)}
    </ol>
    {step === 1 && <div className="demo-step-detail"><ListFilter size={18} aria-hidden="true" /><span>Reject repeated payment IDs in one batch. Allow a new ID with the same amount when other checks pass.</span></div>}
    {step === nodes.length && <ExampleCase />}
  </div>
}
