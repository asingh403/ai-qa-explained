import { getScene } from '../presentation/registry'
import { usePresentation } from '../presentation/usePresentation'
import { PlaceholderScene } from '../scenes/PlaceholderScene'
import { TransformerScene } from '../scenes/transformer/TransformerScene'
import { TestingScene } from '../scenes/testing/TestingScene'
import { EvaluationScene } from '../scenes/evaluation/EvaluationScene'
import { ShieldScene } from '../scenes/shield/ShieldScene'
import { DemoScene } from '../scenes/demo/DemoScene'

export function SceneHost() {
  const { state } = usePresentation()
  if (state.page === 'transformer') return <TransformerScene step={state.step} revision={state.revision} />
  if (state.page === 'testing') return <TestingScene step={state.step} revision={state.revision} playing={state.playing} />
  if (state.page === 'evaluation') return <EvaluationScene />
  if (state.page === 'ai-shield') return <ShieldScene />
  if (state.page === 'live-demo') return <DemoScene />
  const scene = getScene(state.page)
  return <PlaceholderScene label={scene.label} step={state.step} total={scene.steps} revision={state.revision} />
}
