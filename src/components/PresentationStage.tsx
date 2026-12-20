import { useLayoutEffect } from 'react'
import { getScene, scenes } from '../presentation/registry'
import { usePresentation } from '../presentation/usePresentation'
import { SceneHost } from './SceneHost'
import { captions } from '../scenes/transformer/fixture'
import { testingCaptions } from '../scenes/testing/fixture'
import { evaluationCaptions } from '../scenes/evaluation/fixture'
import { shieldCaption } from '../scenes/shield/fixture'
import { demoCaptions } from '../scenes/demo/fixture'

export function PresentationStage() {
  const { state } = usePresentation()
  const scene = getScene(state.page)
  const pageNumber = scenes.indexOf(scene) + 1
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [state.page])
  const caption = state.page === 'transformer' ? captions[state.step - 1]
    : state.page === 'testing' ? testingCaptions[state.step - 1]
    : state.page === 'evaluation' ? evaluationCaptions[state.step - 1]
    : state.page === 'ai-shield' ? shieldCaption(state.step, state.moderationOutcome)
    : demoCaptions[state.step - 1]
  return <main className="stage">
    <div key={scene.id} className="scene-heading">
      <p className="section-label">{String(pageNumber).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')} <span>·</span> {scene.section.split(' / ')[1]}</p>
      <h1>{scene.title}</h1>
      <p className="context">{scene.context}</p>
    </div>
    <div className="scene-viewport"><SceneHost /></div>
    <p className="caption">{caption}</p>
    <div className="sr-only" role="status">Page {pageNumber} of {scenes.length}, {scene.label}, step {state.step} of {scene.steps}. {caption}</div>
  </main>
}
