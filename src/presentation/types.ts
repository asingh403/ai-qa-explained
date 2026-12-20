import type { Page } from './registry'
import type { RetrievalK } from '../scenes/evaluation/fixture'
import type { ModerationOutcome } from '../scenes/shield/fixture'

export type Theme = 'dark' | 'light'
export type State = {
  page: Page
  step: number
  playing: boolean
  theme: Theme
  overlay: boolean
  shieldExplorer?: boolean
  revision: number
  retrievalK: RetrievalK
  moderationOutcome: ModerationOutcome
  demoReadyRevision?: number
}
export type Action =
  | { type: 'navigate'; page: Page }
  | { type: 'theme' }
  | { type: 'demo-ready'; revision: number }
  | { type: 'pause' | 'explore-shield' | 'dismiss-shield' }
  | { type: 'retrieval-k'; k: RetrievalK }
  | { type: 'moderation-outcome'; outcome: ModerationOutcome }
  | { type: 'auto'; revision: number }
  | { type: 'next' | 'previous' | 'replay' | 'toggle' | 'open' | 'close' }
