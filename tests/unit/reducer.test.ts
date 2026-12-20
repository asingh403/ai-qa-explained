import { expect, test } from 'vitest'
import { reducer } from '../../src/presentation/reducer'
import type { State } from '../../src/presentation/types'

const start: State = { page: 'transformer', step: 1, playing: false, theme: 'dark', overlay: false, revision: 0, retrievalK: 5, moderationOutcome: 'allowed' }

test('all positions can be visited forward and backward, with stable endpoints', () => {
  const positions = [start]
  for (let index = 0; index < 24; index++) positions.push(reducer(positions.at(-1)!, { type: 'next' }))
  let current = positions.at(-1)!
  expect(current).toMatchObject({ page: 'live-demo', step: 7 })
  expect(reducer(current, { type: 'next' })).toBe(current)
  for (const expected of positions.slice(0, -1).reverse()) {
    current = reducer(current, { type: 'previous' })
    expect(current).toMatchObject({ page: expected.page, step: expected.step, playing: false })
  }
  expect(reducer(current, { type: 'previous' })).toBe(current)
})

test('autoplay stops at boundary and old scheduled events are ignored', () => {
  const playing = reducer({ ...start, page: 'ai-shield', step: 2 }, { type: 'toggle' })
  const last = reducer(playing, { type: 'auto', revision: 0 })
  expect(last).toMatchObject({ step: 3, playing: false })
  const replay = reducer(last, { type: 'replay' })
  expect(replay).toMatchObject({ step: 1, playing: true })
  expect(reducer(replay, { type: 'auto', revision: 0 })).toBe(replay)
  expect(reducer(replay, { type: 'theme' })).toEqual({ ...replay, theme: 'light' })
  const dialog = reducer(replay, { type: 'open' })
  expect(dialog).toMatchObject({ overlay: true, playing: false })
  expect(reducer(dialog, { type: 'next' })).toBe(dialog)
  expect(reducer(dialog, { type: 'close' })).toMatchObject({ step: 1, overlay: false, playing: false })
})

test('CR007 explorer preserves playback on dismissal and invalidates stale advances on selection', () => {
  const shield = { ...start, page: 'ai-shield' as const, playing: true }
  const open = reducer(shield, { type: 'explore-shield' })
  expect(reducer(open, { type: 'auto', revision: 0 })).toBe(open)
  expect(reducer(open, { type: 'next' })).toBe(open)
  expect(reducer(open, { type: 'dismiss-shield' })).toMatchObject(shield)
  const action = { type: 'moderation-outcome', outcome: 'pii-detected' } as const
  const result = reducer(open, action)
  expect(result).toMatchObject({ step: 2, playing: false, shieldExplorer: false, revision: 1 })
  expect(reducer(result, action).revision).toBe(2)
  expect(reducer(result, { type: 'replay' }).moderationOutcome).toBe('pii-detected')
  expect(reducer(result, { type: 'navigate', page: 'testing' }).moderationOutcome).toBe('allowed')
  expect(reducer(start, action)).toBe(start)
})
