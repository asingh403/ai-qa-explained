import { useLayoutEffect, useRef } from 'react'
import { CircleCheck, CircleX, CloudOff, RotateCcw } from 'lucide-react'
import gsap from 'gsap'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { usePresentation } from '../../presentation/usePresentation'
import { labelExamples, shieldScenarios, type ModerationOutcome } from './fixture'
import './shield.css'

const shieldShape = 'M 140 12 C 104 34 56 47 15 51 C 15 153 53 225 140 266 C 227 225 265 153 265 51 C 224 47 176 34 140 12 Z'
const insetShape = 'M 140 22 C 107 41 66 52 45 54 C 43 143 67 218 140 254 C 213 218 237 143 235 54 C 214 52 173 41 140 22 Z'
const wave = 'M 0 30 C 80 9 110 58 210 31 S 340 9 420 31 C 346 52 313 18 210 30 S 82 55 0 38 Z'
const path = 'M 0 34 C 74 23 130 50 210 32 S 340 14 420 32'
const icons = { allowed: CircleCheck, blocked: CircleX, unavailable: CloudOff }

function SignalStream({ outgoing, playing, reduced }: { outgoing?: boolean; playing: boolean; reduced: boolean }) {
  const svg = useRef<SVGSVGElement>(null)
  useLayoutEffect(() => {
    const stream = svg.current
    if (playing && !reduced) stream?.unpauseAnimations()
    else stream?.pauseAnimations()
  }, [playing, reduced])
  return <svg ref={svg} className="shield-stream" data-stream={outgoing ? 'outgoing' : 'incoming'}
    data-moving={playing && !reduced} viewBox="0 0 420 68" preserveAspectRatio="none" aria-hidden="true">
    <path className="shield-wave" d={wave} />
    <path className="shield-wave-outline" d={path} />
    {Array.from({ length: 32 }, (_, index) => {
      const x = 9 + index * 12.9
      const y = 33 + Math.sin(index * 0.61) * 6 + ((index * 7) % 13 - 6)
      return <circle key={index} cx={x} cy={y} r={0.9 + (index % 5) * 0.31} opacity={0.18 + (index % 6) * 0.105} />
    })}
    {!reduced && <circle className="shield-moving-signal" r="4">
      <animateMotion path={path} dur="2.8s" repeatCount="indefinite" />
    </circle>}
  </svg>
}

function ShieldGraphic({ outcome }: { outcome?: ModerationOutcome }) {
  return <figure className="shield-figure" data-outcome={outcome ?? 'pending'}>
    <svg viewBox="0 0 280 278" role="img" aria-label={outcome ? shieldScenarios[outcome].label + ' shield' : 'Shield waiting for a decision'}>
      <path className="shield-outer" d={shieldShape} />
      <path className="shield-inner" d={insetShape} />
      <path className="shield-rim" d="M 17 51 C 63 48 113 35 140 13 C 167 35 217 48 263 51" />
      {outcome === 'allowed' && <path className="shield-mark" d="m94 141 33 32 60-69" />}
      {outcome === 'blocked' && <path className="shield-mark" d="m107 107 66 66m0-66-66 66" />}
      {outcome === 'unavailable' && <path className="shield-mark" d="M 140 100 V 148 M 140 176 V 177" />}
      {!outcome && <path className="shield-mark" d="M 116 139 H 164" />}
    </svg>
    <figcaption><strong>AI-Shield</strong><span>Input moderation</span></figcaption>
  </figure>
}

function HumanReview() {
  return <div className="shield-review" aria-label="Moderation decisions compared with human labels">
    <div>
      <h2>Compare outcomes with human labels</h2>
      <p>Illustrative examples using the same fictional input policy.</p>
    </div>
    <div className="shield-label-examples">
      {labelExamples.map(example => <section key={example.kind} aria-label={example.kind}>
        <h3>{example.kind}</h3>
        <p>“{example.request}”</p>
        <dl><div><dt>Moderation decision</dt><dd>{example.decision}</dd></div>
          <div><dt>Human label</dt><dd>{example.human}</dd></div></dl>
        <p>{example.effect}</p>
      </section>)}
    </div>
    <div className="shield-recovery"><RotateCcw size={17} aria-hidden="true" /><span>After a stopped request, select Allowed and replay to see retrieval resume.</span></div>
  </div>
}

export function ShieldScene() {
  const { state, dispatch } = usePresentation()
  const { step, revision, playing, moderationOutcome: outcome } = state
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const scenario = shieldScenarios[outcome]
  const OutcomeIcon = icons[outcome]

  useLayoutEffect(() => {
    const element = root.current
    if (!element || reduced) return
    const animation = gsap.context(() => {
      if (step === 1) gsap.from('[data-stream="incoming"]', { scaleX: 0.1, transformOrigin: 'left', opacity: 0.3, duration: 1.2 })
      if (step === 2) {
        const timeline = gsap.timeline()
        timeline.from('.shield-mark', { opacity: 0, scale: 0.75, transformOrigin: 'center', duration: 0.46 })
        if (outcome === 'allowed') timeline.from('[data-stream="outgoing"]', { scaleX: 0, transformOrigin: 'left', duration: 1.2 }, 0.28)
        else timeline.from('.shield-stop', { opacity: 0, x: -6, duration: 0.44 }, 0.25)
      }
      if (step === 3) gsap.from('.shield-label-examples section', { opacity: 0.3, y: 8, duration: 0.48, stagger: 0.1 })
    }, element)
    return () => animation.revert()
  }, [step, revision, reduced, outcome])

  return <div className="shield-scene" data-step={step} ref={root}>
    <div className="shield-controls" role="group" aria-label="Moderation scenario">
      {(Object.keys(shieldScenarios) as ModerationOutcome[]).map(value => <button type="button" key={value}
        data-outcome={value} aria-pressed={value === outcome}
        onClick={() => dispatch({ type: 'moderation-outcome', outcome: value })}>{shieldScenarios[value].label}</button>)}
    </div>
    {step === 3 ? <HumanReview /> : <>
      <div className="shield-route">
        <div className="shield-channel shield-input">
          <h2>Banking request</h2>
          <SignalStream playing={playing} reduced={reduced} />
        </div>
        <ShieldGraphic outcome={step === 2 ? outcome : undefined} />
        <div className="shield-channel shield-destination" aria-live="polite">
          <h2>{step === 1 ? 'Awaiting decision' : scenario.destination}</h2>
          {step === 2 && outcome === 'allowed' && <SignalStream outgoing playing={playing} reduced={reduced} />}
          {step === 2 && outcome !== 'allowed' && <div className="shield-stop" data-outcome={outcome}>
            <OutcomeIcon size={28} aria-hidden="true" /><span>No downstream request</span>
          </div>}
        </div>
      </div>
      <p className="shield-request"><span>Synthetic example</span> “{scenario.request}”</p>
    </>}
  </div>
}
