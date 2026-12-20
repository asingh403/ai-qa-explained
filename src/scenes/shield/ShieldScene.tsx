import { useLayoutEffect, useRef } from 'react'
import { RotateCcw } from 'lucide-react'
import gsap from 'gsap'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { usePresentation } from '../../presentation/usePresentation'
import { labelExamples, policyNote, scenarioIds, shieldScenarios, type ModerationOutcome } from './fixture'
import { ScenarioDialog } from './ScenarioDialog'
import './shield.css'

const shieldShape = 'M 140 12 C 104 34 56 47 15 51 C 15 153 53 225 140 266 C 227 225 265 153 265 51 C 224 47 176 34 140 12 Z'
const insetShape = 'M 140 22 C 107 41 66 52 45 54 C 43 143 67 218 140 254 C 213 218 237 143 235 54 C 214 52 173 41 140 22 Z'
const wave = 'M 0 30 C 80 9 110 58 210 31 S 340 9 420 31 C 346 52 313 18 210 30 S 82 55 0 38 Z'
const path = 'M 0 34 C 74 23 130 50 210 32 S 340 14 420 32'
function SignalStream({ outgoing, playing, reduced, stopped }: { outgoing?: boolean; playing: boolean; reduced: boolean; stopped?: boolean }) {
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
    {!reduced && <g className="shield-trail">{Array.from({ length: 10 }, (_, index) =>
      <circle key={index} r={2 + index % 3} cx={-index * 6} cy={32 + Math.sin(index * 5) * 7} />)}</g>}
    {stopped && !reduced && <g className="shield-impact">{Array.from({ length: 14 }, (_, index) =>
      <circle key={index} r={1 + index % 4} cx="390" cy="32" />)}</g>}
    {!reduced && <circle className="shield-moving-signal" r="4">
      <animateMotion path={path} dur="2.8s" repeatCount="indefinite" />
    </circle>}
  </svg>
}

function ShieldGraphic({ outcome }: { outcome?: ModerationOutcome }) {
  const { dispatch } = usePresentation()
  return <figure className="shield-figure" data-outcome={outcome ?? 'pending'}>
    <div className="shield-art">
    <svg viewBox="0 0 280 278" role="img" aria-label={outcome ? shieldScenarios[outcome].label + ' shield' : 'Shield waiting for a decision'}>
      <path className="shield-outer" d={shieldShape} />
      <path className="shield-inner" d={insetShape} />
      <path className="shield-rim" d="M 17 51 C 63 48 113 35 140 13 C 167 35 217 48 263 51" />
      <path className="shield-mark" d={outcome ? shieldScenarios[outcome].mark : 'M 116 139 H 164'} />
    </svg>
    <button type="button" className="shield-hotspot" aria-label="Explore moderation scenarios"
      aria-haspopup="dialog" onClick={event => {
        event.currentTarget.focus({ preventScroll: true })
        dispatch({ type: 'explore-shield' })
      }}>
      <span role="tooltip">Explore moderation scenarios</span>
    </button>
    </div>
    <figcaption><strong>AI-Shield</strong><span>Input moderation</span></figcaption>
  </figure>
}

function HumanReview() {
  return <div className="shield-review" aria-label="Moderation decisions compared with human labels">
    <div>
      <h2>Compare outcomes with human labels</h2>
      <p>Illustrative policy for this comparison only. Test data must use fictional identifiers.</p>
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
    <div className="shield-recovery"><RotateCcw size={17} aria-hidden="true" /><span>Select Allowed to see retrieval resume after a stopped request.</span></div>
  </div>
}

export function ShieldScene() {
  const { state, dispatch } = usePresentation()
  const { step, revision, playing, moderationOutcome: outcome } = state
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const scenario = shieldScenarios[outcome]
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const paused = Boolean(state.shieldExplorer || state.overlay)
  const pass = scenario.effect === 'pass' || scenario.effect === 'mask'
  const mask = step === 2 && scenario.effect === 'mask'
  const Icon = scenario.icon

  useLayoutEffect(() => {
    const element = root.current
    if (!element || reduced) return
    const animation = gsap.context(() => {
      const sequence = gsap.timeline()
      timeline.current = sequence
      if (step === 3) {
        sequence.from('.shield-label-examples section', { opacity: 0.3, y: 8, duration: 0.48, stagger: 0.1 })
        return
      }
      sequence.fromTo('.shield-input .shield-trail', { x: 30, opacity: 1 },
        { x: 390, duration: 1.2, ease: 'none' })
        .set('.shield-input .shield-trail', { opacity: 0 })
      if (step === 1) return
      sequence.from('.shield-mark', { opacity: 0, scale: 0.7, transformOrigin: 'center', duration: 0.45 }, 1.2)
      if (scenario.effect === 'mask') {
        sequence.fromTo('.shield-original', { opacity: 1 }, { opacity: 0, duration: 0.4 })
          .from('.shield-clean', { opacity: 0, y: 4, duration: 0.5 })
      }
      if (pass) {
        sequence.from('.shield-destination .shield-stream', { opacity: 0, duration: 0.15 })
          .fromTo('.shield-destination .shield-trail', { x: 30 }, { x: 420, duration: 1.2, ease: 'none' })
          .set('.shield-destination .shield-trail', { opacity: 0 })
      } else {
        const deflect = scenario.effect === 'deflect'
        sequence.fromTo('.shield-impact circle', { opacity: 1 }, {
          x: i => -(deflect ? 130 : 30) - (i % 5) * 12,
          y: i => (i % 2 ? 1 : -1) * ((deflect ? 80 : 15) + (i % 7) * 6),
          scale: deflect ? 0.8 : 0, opacity: 0, duration: 0.65,
        }, 1.2)
      }
      sequence.from('.shield-destination h2', { opacity: 0, duration: 0.25 }, 1.2)
    }, element)
    return () => { timeline.current = null; animation.revert() }
  }, [step, revision, reduced, scenario, pass])

  useLayoutEffect(() => {
    timeline.current?.paused(paused)
  }, [paused, revision, reduced])

  return <div className="shield-scene" data-step={step} data-tone={scenario.color} data-paused={paused} ref={root}>
    <div className="shield-controls" role="group" aria-label="Moderation scenario">
      {scenarioIds.map(value => <button type="button" key={value}
        data-tone={shieldScenarios[value].color} aria-pressed={value === outcome}
        onClick={() => dispatch({ type: 'moderation-outcome', outcome: value })}>{shieldScenarios[value].label}</button>)}
    </div>
    {step === 3 ? <HumanReview /> : <>
      <div className="shield-route">
        <div className="shield-channel shield-input">
          <h2>Incoming prompt</h2>
          <SignalStream key={revision} playing={playing && !paused} reduced={reduced} stopped={step === 2 && !pass} />
        </div>
        <ShieldGraphic outcome={step === 2 ? outcome : undefined} />
        <div className="shield-channel shield-destination" aria-live="polite">
          <h2>{step === 1 ? 'Awaiting decision' : scenario.action}</h2>
          {step === 2 && pass && <SignalStream key={revision} outgoing playing={playing && !paused} reduced={reduced} />}
          {step === 2 && !pass && <div className="shield-stop">
            <Icon size={28} aria-hidden="true" /><span>No downstream request</span>
          </div>}
        </div>
      </div>
      <div className="shield-request" key={revision}>
        <span>Synthetic example · simulated policy</span>
        {mask ? <div className="shield-transform">
          {!reduced && <div className="shield-original" aria-hidden="true">{scenario.request.split(scenario.sensitive).map((part,i) =>
            i % 2 ? <mark key={i}>{part}</mark> : part)}</div>}
          <div className="shield-clean">{scenario.request.replace(scenario.sensitive, '[REDACTED]')}</div>
        </div> : scenario.effect === 'scatter'
          ? <><mark>{scenario.request.split(' before ')[0]}</mark> before {scenario.request.split(' before ')[1]}</>
          : scenario.request}
        {scenario.effect === 'mask' && <small>{policyNote}</small>}
        {step === 2 && <span className="sr-only">{scenario.reason}</span>}
      </div>
    </>}
    {state.shieldExplorer && <ScenarioDialog />}
  </div>
}
