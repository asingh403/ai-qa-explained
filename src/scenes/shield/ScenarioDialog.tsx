import { useLayoutEffect, useRef } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { usePresentation } from '../../presentation/usePresentation'
import { useReducedMotion } from '../../presentation/useReducedMotion'
import { policyNote, scenarioIds, shieldScenarios, type ModerationOutcome } from './fixture'

export function ScenarioDialog() {
  const { state, dispatch } = usePresentation()
  const dialog = useRef<HTMLDialogElement>(null)
  const closing = useRef(false)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    const target = element.scrollHeight > element.clientHeight ? '.scenario-close' : '[aria-pressed="true"]'
    element.querySelector<HTMLButtonElement>(target)?.focus({ preventScroll: true })
    element.scrollTop = 0
    return () => {
      element.getAnimations().forEach(animation => animation.cancel())
      element.close()
    }
  }, [])

  function finish(outcome?: ModerationOutcome) {
    if (closing.current) return
    closing.current = true
    const commit = () => dispatch(outcome ? { type: 'moderation-outcome', outcome } : { type: 'dismiss-shield' })
    if (reduced) return commit()
    const animation = dialog.current!.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.98)' }],
      { duration: 160, fill: 'forwards' })
    animation.onfinish = () => { if (dialog.current?.open) commit() }
  }

  return <dialog ref={dialog} className="scenario-dialog" aria-labelledby="scenario-title"
    aria-describedby="scenario-hint" onCancel={event => { event.preventDefault(); finish() }}
    onClick={event => {
      if (event.target !== event.currentTarget) return
      const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) finish()
    }}>
    <div className="scenario-toolbar"><button className="scenario-close" aria-label="Close scenarios" onClick={() => finish()}><X /></button></div>
    <h2 id="scenario-title">Interactive moderation scenarios</h2>
    <p id="scenario-hint">Select a scenario to see how AI-Shield responds.</p>
    <table aria-labelledby="scenario-title">
      <thead><tr><th scope="col">Scenario</th><th scope="col">Example prompt</th>
        <th scope="col">Moderation decision</th><th scope="col">Next action</th></tr></thead>
      <tbody>{scenarioIds.map(id => {
        const { icon: Icon, label, request, decision, action, color } = shieldScenarios[id]
        const selected = id === state.moderationOutcome
        return <tr key={id} data-tone={color} data-selected={selected} onClick={() => finish(id)}>
          <th scope="row"><button aria-pressed={selected} aria-describedby={id + '-details ' + id + '-decision ' + id + '-action'}>
            <Icon aria-hidden="true" size={20} />{label}</button></th>
          <td data-label="Example prompt" id={id + '-details'}>{request}</td>
          <td id={id + '-decision'} data-label="Moderation decision">{decision}</td>
          <td id={id + '-action'} data-label="Next action">{action}<ArrowRight aria-hidden="true" size={18} /></td>
        </tr>
      })}</tbody>
    </table>
    <p className="scenario-note">{policyNote}</p>
  </dialog>
}
