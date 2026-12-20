import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw, Sparkles } from 'lucide-react'
import { firstPage, getScene } from '../presentation/registry'
import { usePresentation } from '../presentation/usePresentation'
import { StepProgress } from './StepProgress'

export function PresentationControls({ finish }: { finish: () => void }) {
  const { state, dispatch } = usePresentation()
  const total = getScene(state.page).steps
  const complete = state.step === total
  const end = complete && state.page === 'live-demo'
  const finishReady = end && state.demoReadyRevision === state.revision
  const icon = { size: 20, 'aria-hidden': true } as const
  return <footer className="control-rail" aria-label="Presentation controls">
    <div className="transport">
      <button type="button" title="Previous" aria-label="Previous" disabled={state.page === firstPage && state.step === 1}
        onClick={() => dispatch({ type: 'previous' })}><ArrowLeft {...icon} /></button>
      <button type="button" title="Replay" aria-label="Replay" onClick={() => dispatch({ type: 'replay' })}><RotateCcw {...icon} /></button>
      <button type="button" title={state.playing ? 'Pause' : 'Play'} aria-label={state.playing ? 'Pause' : 'Play'} disabled={complete}
        onClick={() => dispatch({ type: 'toggle' })}>{state.playing ? <Pause {...icon} /> : <Play {...icon} />}</button>
      <button type="button" onClick={() => dispatch({ type: 'open' })}>Deep dive +</button>
    </div>
    <StepProgress step={state.step} total={total} />
    {end ? finishReady && <button className="next-action finish-presentation" type="button" onClick={finish}>
      <Sparkles {...icon} /> Finish presentation
    </button> : <button className="next-action" data-boundary={complete} type="button" onClick={() => dispatch({ type: 'next' })}>
      {complete ? 'Next page' : 'Next step'} <ArrowRight {...icon} />
    </button>}
  </footer>
}
