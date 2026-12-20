import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight, CircleAlert, CircleCheck, CircleX, MessageSquare } from 'lucide-react'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { checks, paymentBaseline, responses } from './fixture'
import './testing.css'

const icons = [CircleCheck, CircleAlert, CircleX]
const branches = [
  { end: 60, ribbon: 'M 0 174 C 142 169 270 63 410 59 C 270 51 143 156 0 180 Z' },
  { end: 180, ribbon: 'M 0 174 C 150 160 263 164 410 179 C 260 193 121 193 0 185 Z' },
  { end: 300, ribbon: 'M 0 178 C 143 189 270 286 410 299 C 270 306 144 202 0 185 Z' },
] as const

const singlePath = 'M 0 180 C 142 180 263 180 410 180'
const branchPath = (end: number) => `M 0 180 C 156 180 244 ${end} 410 ${end}`

function BranchSignal({ path, delay = 0 }: { path: string; delay?: number }) {
  return <circle className="branch-signal" r="3.6" opacity="0">
    <animateMotion path={path} begin={delay + 's'} dur="3.2s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.16;0.83;1"
      begin={delay + 's'} dur="3.2s" repeatCount="indefinite" />
  </circle>
}

function BranchParticles({ end }: { end: number }) {
  return Array.from({ length: 26 }, (_, index) => {
    const t = (index + 1) / 28
    const u = 1 - t
    const x = 3 * u * u * t * 156 + 3 * u * t * t * 244 + t * t * t * 410
    const eased = t * t * (3 - 2 * t)
    const y = 180 + (end - 180) * eased + ((index * 7) % 11 - 5) * Math.sin(t * Math.PI)
    return <circle className="branch-particle" key={index} cx={x} cy={y}
      r={0.85 + (index % 4) * 0.38} opacity={0.28 + (index % 5) * 0.12} />
  })
}

function BranchDiagram({ step, playing, reduced }: { step: number; playing: boolean; reduced: boolean }) {
  const svg = useRef<SVGSVGElement>(null)
  const showResponses = step >= 2
  const reveal = step === 3
  useLayoutEffect(() => {
    const diagram = svg.current
    if (!diagram) return
    diagram.setCurrentTime(0)
  }, [step])

  useLayoutEffect(() => {
    const diagram = svg.current
    if (playing && !reduced) diagram?.unpauseAnimations()
    else diagram?.pauseAnimations()
  }, [playing, reduced])

  return <div className="testing-diagram" data-state={step}>
    <div className="testing-source">
      <MessageSquare aria-hidden="true" size={43} strokeWidth={1.6} />
      <strong>Same prompt</strong>
      <span>{showResponses ? '3 runs' : '1 prompt'}</span>
    </div>
    <svg ref={svg} className="testing-branches" data-flowing={playing && !reduced}
      viewBox="0 0 410 360" preserveAspectRatio="none" aria-hidden="true">
      {showResponses ? branches.map(({ end, ribbon }, index) => <g key={end}
        className="testing-branch" data-tone={reveal ? responses[index].id : 'neutral'}>
        <path className="branch-ribbon" d={ribbon} />
        <path className="branch-line" pathLength="1" d={branchPath(end)} />
        {reveal && <BranchParticles end={end} />}
        {!reduced && <BranchSignal path={branchPath(end)} delay={index * 0.23} />}
      </g>) : <g className="testing-branch">
        <path className="branch-line" pathLength="1" d={singlePath} />
        {!reduced && <BranchSignal path={singlePath} />}
      </g>}
    </svg>
    {showResponses && <ol className="testing-answers" aria-label="Three illustrative answers">
      {responses.map(({ id, verdict, before, decisive, after, detail, reason }, index) => {
        const Icon = icons[index]
        return <li key={id} data-tone={reveal ? id : 'neutral'}>
          <div className="testing-answer-icon" aria-hidden="true">
            {reveal ? <Icon size={28} strokeWidth={1.6} /> : <span>{index + 1}</span>}
          </div>
          <div>
            {reveal && <span className="testing-verdict">{verdict}</span>}
            <h2>{before}{reveal ? <mark>{decisive}</mark> : decisive}{after}</h2>
            {detail && <p>{detail}</p>}
            {reveal && <p className="testing-reason">{reason}</p>}
          </div>
        </li>
      })}
    </ol>}
  </div>
}

function VerificationChecks() {
  return <div className="testing-checks">
    <p className="testing-baseline">Before each test, reset to accepted <strong>{paymentBaseline.id}</strong> · {paymentBaseline.amount}</p>
    <div className="testing-assertions" aria-label="Deterministic assertions">
      {checks.map(check => <div key={check.id} className="testing-assertion">
        <span className="testing-verdict">Deterministic assertion</span>
        <h2>{check.condition}</h2>
        <div className="assertion-route">
          <code>{check.id} · {check.amount}</code>
          <ArrowRight aria-hidden="true" size={20} />
          <strong>Expect {check.expected.toLowerCase()}</strong>
        </div>
      </div>)}
    </div>
    <div className="testing-human">
      <strong>Semantic or human review</strong>
      <p>Does the answer test the intended ID rule and give a usable input and expected result?</p>
    </div>
  </div>
}

export function TestingScene({ step, revision, playing }: { step: number; revision: number; playing: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    if (reduced || !root.current) return
    const animation = gsap.context(() => {
      const timeline = gsap.timeline()
      if (step <= 3) {
        timeline.from('.branch-line', { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.2, stagger: 0.16 })
        timeline.from('.branch-ribbon', { opacity: 0, duration: 0.9, stagger: 0.16 }, 0.25)
        timeline.from('.testing-answers li', { opacity: 0.25, x: -7, duration: 0.75, stagger: 0.14 }, 0.45)
      } else {
        timeline.from('.testing-assertion, .testing-human', { opacity: 0.35, y: 8, stagger: 0.17, duration: 0.68 })
      }
    }, root.current)
    return () => animation.revert()
  }, [step, revision, reduced])

  return <div ref={root} className="testing-scene">
    {step < 4 ? <BranchDiagram step={step} playing={playing} reduced={reduced} /> : <VerificationChecks />}
  </div>
}
