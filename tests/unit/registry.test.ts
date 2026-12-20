import { expect, test } from 'vitest'
import { pageFromHash, scenes } from '../../src/presentation/registry'

test('registry holds the five routes and 25 positions', () => {
  expect(scenes.map(scene => scene.id)).toEqual(['transformer', 'testing', 'evaluation', 'ai-shield', 'live-demo'])
  expect(scenes.reduce((total, scene) => total + scene.steps, 0)).toBe(25)
  for (const scene of scenes) expect(pageFromHash('#' + scene.id)).toBe(scene.id)
  expect(pageFromHash('#missing')).toBe('transformer')
})
