import { demoCaptions } from '../scenes/demo/fixture'
import { evaluationRule } from '../scenes/evaluation/fixture'

const prompt = '“Generate test cases for duplicate payment detection.”'

export const scenes = [
  { id: 'transformer', label: 'Transformer', section: '01 / TRANSFORMER LAYER', title: 'Inside the language model', context: prompt, steps: 7 },
  { id: 'testing', label: 'Testing', section: '02 / ILLUSTRATIVE RUNS', title: 'One prompt, three different answers', context: prompt, steps: 4 },
  { id: 'evaluation', label: 'Evaluation', section: '03 / SAMPLE EVALUATION', title: 'How well did the system perform?', context: evaluationRule, steps: 4 },
  { id: 'ai-shield', label: 'AI-Shield', section: '04 / MODERATION SCENARIOS', title: 'What reaches the model?', context: 'AI-Shield checks the request before the agent can use it.', steps: 3 },
  { id: 'live-demo', label: 'Generator', section: '05 / DEMO WORKFLOW', title: 'The Test Case Generator', context: 'Follow a typed banking requirement through the application with moderation enabled.', steps: demoCaptions.length },
] as const

export type Page = typeof scenes[number]['id']
export const firstPage = scenes[0].id

export function pageFromHash(hash: string): Page {
  return scenes.find(scene => '#' + scene.id === hash)?.id ?? firstPage
}

export function getScene(page: Page) {
  return scenes.find(scene => scene.id === page)!
}
