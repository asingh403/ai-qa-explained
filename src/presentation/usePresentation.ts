import { createContext, useContext, type Dispatch } from 'react'
import type { Action, State } from './types'

export const PresentationContext = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null)

export function usePresentation() {
  const context = useContext(PresentationContext)
  if (!context) throw new Error('PresentationProvider is required')
  return context
}
