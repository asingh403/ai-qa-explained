import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../presentation/useReducedMotion'

export function PlaceholderScene({ label, step, total, revision }: {
  label: string; step: number; total: number; revision: number
}) {
  const content = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    if (!revision || reduced) return
    const animation = gsap.context(() => {
      gsap.from(content.current, { opacity: 0.55, y: 6, duration: 0.35, ease: 'power2.out' })
    })
    return () => animation.revert()
  }, [revision, reduced])

  return <div className="placeholder" ref={content}>
    <span className="placeholder-label">{label}</span>
    <span className="placeholder-step">Step {step} of {total}</span>
  </div>
}
