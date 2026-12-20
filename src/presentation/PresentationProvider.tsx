import { useReducer, type ReactNode } from 'react'
import { usePlaybackController } from '../motion/usePlaybackController'
import { pageFromHash } from './registry'
import { reducer } from './reducer'
import { useTheme, readTheme } from './useTheme'
import { useHashNavigation } from './useHashNavigation'
import { PresentationContext } from './usePresentation'
import type { State } from './types'
import { defaultK } from '../scenes/evaluation/fixture'
import { defaultOutcome } from '../scenes/shield/fixture'

function initialState(): State {
  return { page: pageFromHash(location.hash), step: 1, playing: false,
    overlay: false, shieldExplorer: false, theme: readTheme(), revision: 0, retrievalK: defaultK, moderationOutcome: defaultOutcome }
}

export function PresentationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState)
  useTheme(state.theme)
  useHashNavigation(state.page, dispatch)
  const seconds = state.page === 'evaluation' ? 10
    : state.page === 'testing' || state.page === 'ai-shield' ? 8 : 3
  usePlaybackController(state.revision, state.playing && !state.shieldExplorer, dispatch, seconds)
  return <PresentationContext.Provider value={{ state, dispatch }}>{children}</PresentationContext.Provider>
}
