import { useLayoutEffect, useRef } from 'react'
import { ExternalLink, Sparkles, X } from 'lucide-react'
import gsap from 'gsap'
import confetti from 'canvas-confetti'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { useDemoDialog } from './useDemoDialog'
import './closing.css'

const celebrationMs = 10_000
const colors = ['#49DBFF', '#B199FF', '#41E6B2', '#FFBF57', '#FF6685']

export function CelebrationDialog({ close, openDemo, notice }: {
  close: () => void; openDemo: () => void; notice: string
}) {
  const dialog = useDemoDialog()
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const motionAtOpen = useRef(!reduced)
  const fired = useRef(false)

  useLayoutEffect(() => {
    const element = dialog.current
    if (!element || reduced || !motionAtOpen.current || fired.current) return
    const surface = canvas.current
    // A dedicated canvas lets this dialog cancel its particles on any dismissal.
    const burst = surface ? confetti.create(surface, { resize: true, disableForReducedMotion: true }) : null
    let waveTimer: number | undefined
    const started = performance.now()
    function launchWave() {
      const elapsed = performance.now() - started
      if (!burst || elapsed >= celebrationMs - 1200) return
      const count = fired.current ? 18 : 46
      fired.current = true
      const options = { particleCount: count, spread: 53, startVelocity: 43, gravity: 0.8, ticks: 155, scalar: 0.85, colors }
      void burst({ ...options, angle: 65, origin: { x: 0.07, y: 0.94 } })
      void burst({ ...options, angle: 115, origin: { x: 0.93, y: 0.94 } })
      waveTimer = window.setTimeout(launchWave, 700)
    }
    waveTimer = window.setTimeout(launchWave, 300)
    const stop = window.setTimeout(() => {
      window.clearTimeout(waveTimer)
      burst?.reset()
    }, celebrationMs)
    const animation = gsap.context(() => {
      const seconds = celebrationMs / 1000
      if (surface) gsap.to(surface, { opacity: 0, duration: 0.8, delay: seconds - 0.8 })
      gsap.to('.celebration-icon svg', {
        filter: 'drop-shadow(0 0 7px currentColor)', duration: 0.75, delay: 0.7,
        ease: 'sine.inOut', repeat: 11, yoyo: true,
      })
      gsap.fromTo('.celebration-glint', { opacity: 0, scale: 0.2, rotation: -25 }, {
        opacity: 1, scale: 1, rotation: 15, duration: 0.45, delay: 0.7,
        ease: 'sine.inOut', stagger: { each: 0.3, repeat: 9, repeatDelay: 0.4, yoyo: true },
      })
      const sequence = gsap.timeline({ delay: 0.3 })
      sequence.from('.celebration-icon', { opacity: 0, scale: 0.64, rotation: -15, duration: 0.36 })
      sequence.from('.celebration-title', { opacity: 0, scale: 0.94, duration: 0.6 })
      sequence.from('.celebration-subtitle', { opacity: 0, y: 9, duration: 0.4 })
      sequence.from('.celebration-launch', { opacity: 0, y: 8, duration: 0.5 })
    }, element)

    return () => {
      animation.revert()
      window.clearTimeout(waveTimer)
      window.clearTimeout(stop)
      burst?.reset()
    }
  }, [dialog, reduced])

  return <dialog ref={dialog} className="celebration-dialog" aria-labelledby="celebration-title"
    onCancel={event => { event.preventDefault(); close() }}>
    {!reduced && <canvas className="celebration-confetti" ref={canvas} aria-hidden="true" />}
    <button type="button" className="celebration-close" data-initial-focus aria-label="Close celebration" onClick={close}><X aria-hidden="true" size={24} /></button>
    <div className="celebration-content">
      <div className="celebration-icon" aria-hidden="true">
        <Sparkles size={76} strokeWidth={1.25} />
        {!reduced && <><span className="celebration-glint" /><span className="celebration-glint" /><span className="celebration-glint" /></>}
      </div>
      <h2 className="celebration-title" id="celebration-title">Thanks for joining!</h2>
      <p className="celebration-subtitle">Time for the live demo.</p>
      <button type="button" className="celebration-launch demo-primary" onClick={openDemo}>Open live demo <ExternalLink aria-hidden="true" size={21} /></button>
      <button type="button" className="celebration-back" onClick={close}>Back to presentation</button>
    </div>
    <p className="demo-notice" role="status">{notice}</p>
  </dialog>
}
