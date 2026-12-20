import { getScene, scenes } from './registry'
import type { Action, State } from './types'
import { defaultK } from '../scenes/evaluation/fixture'
import { defaultOutcome } from '../scenes/shield/fixture'

export function reducer(state: State, action: Action): State {
  const index = scenes.findIndex(scene => scene.id === state.page)
  const complete = state.step === getScene(state.page).steps
  const position = (page: State['page'], step: number, playing = false): State => ({
    ...state, page, step, playing, overlay: false, shieldExplorer: false, revision: state.revision + 1,
    retrievalK: page === state.page ? state.retrievalK : defaultK,
    moderationOutcome: page === state.page ? state.moderationOutcome : defaultOutcome,
  })

  if (state.shieldExplorer && action.type !== 'moderation-outcome') {
    if (action.type === 'dismiss-shield') return { ...state, shieldExplorer: false }
    if (action.type !== 'navigate') return state
  }
  switch (action.type) {
    case 'explore-shield':
      return state.page === 'ai-shield' && !state.overlay && state.step !== 3
        ? { ...state, shieldExplorer: true } : state
    case 'dismiss-shield': return state
    case 'pause': return state.playing ? { ...state, playing: false } : state
    case 'demo-ready':
      return state.page === 'live-demo' && complete && action.revision === state.revision
        ? { ...state, demoReadyRevision: action.revision } : state
    case 'navigate': return { ...position(action.page, 1), retrievalK: defaultK, moderationOutcome: defaultOutcome }
    case 'theme': return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }
    case 'open': return { ...state, playing: false, overlay: true }
    case 'close': return { ...state, overlay: false }
  }

  if (state.overlay) return state
  switch (action.type) {
    case 'retrieval-k': return state.page === 'evaluation' ? { ...state, retrievalK: action.k } : state
    case 'moderation-outcome': return state.page === 'ai-shield' ? { ...position(state.page, 2), moderationOutcome: action.outcome } : state
    case 'next': {
      const next = scenes[index + 1]
      if (!complete) return position(state.page, state.step + 1)
      return next ? position(next.id, 1) : state
    }
    case 'previous': {
      const previous = scenes[index - 1]
      if (state.step > 1) return position(state.page, state.step - 1)
      return previous ? position(previous.id, previous.steps) : state
    }
    case 'toggle': return complete ? state : { ...state, playing: !state.playing }
    case 'replay': return position(state.page, 1, true)
    case 'auto':
      if (!state.playing || complete || action.revision !== state.revision) return state
      return position(state.page, state.step + 1, state.step + 1 < getScene(state.page).steps)
  }
}
