import { expect, test } from '@playwright/test'

const evidence = 'docs/evidence/CR-003/workflow'
const headings = ['Typed input', 'AI-Shield', 'LangChain', 'Mistral', 'MongoDB Atlas', 'Language model', 'QA review']

for (const theme of ['dark', 'light'] as const) {
  test('P6-T01 and T02 offline walkthrough in ' + theme, async ({ page, context }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    const external: string[] = []
    page.on('request', request => {
      if (!request.url().startsWith('http://127.0.0.1:4173/')) external.push(request.url())
    })
    await page.goto('/#live-demo')
    const workflow = page.getByRole('list', { name: 'Verified source workflow' })
    const next = page.getByRole('button', { name: 'Next step' })
    for (const [index, heading] of headings.entries()) {
      const active = workflow.locator('[aria-current="step"]')
      await expect(active.getByRole('heading', { name: heading, exact: true })).toBeVisible()
      await expect(active.locator('svg')).toBeVisible()
      await expect(workflow.locator('[data-revealed="true"]')).toHaveCount(index + 1)
      await expect(page.getByRole('link', { name: 'Launch live demo' })).toHaveCount(0)
      await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(index + 1))
      await page.screenshot({ path: evidence + '/' + theme + '-step-' + (index + 1) + '.png' })
      if (index < headings.length - 1) await next.click()
    }
    await expect(page.getByRole('button', { name: 'Finish presentation' })).toBeVisible()
    await expect(page.locator('.demo-example')).toContainText(/PAY-101.*Expect reject.*PAY-102.*Expect accept/s)
    await page.keyboard.press('ArrowRight')
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '7')
    await page.getByRole('button', { name: 'Deep dive +' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toContainText('skips pre-generation text retrieval')
    await expect(dialog).toContainText('after generation')
    await expect(dialog).toContainText('LangChain orchestration')
    await page.screenshot({ path: evidence + '/' + theme + '-deep-dive.png' })
    await page.keyboard.press('Escape')
    expect(external).toEqual([])
    expect(context.pages()).toHaveLength(1)
  })
}

test('P6-T01 final workflow fits desktop and reflows on mobile', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, height] of [[1366, 768], [1920, 1080], [390, 844]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/#live-demo')
    await page.reload()
    for (let step = 1; step < 7; step++) await page.getByRole('button', { name: 'Next step' }).click()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    if (width >= 1366) expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height)
    await page.screenshot({ path: evidence + '/step-7-' + width + 'x' + height + '.png', fullPage: true })
  }
})

test('P6-T01 connectors reveal left to right and finish at QA review', async ({ page }) => {
  await page.goto('/#live-demo')
  await page.evaluate(() => document.fonts.ready)
  const active = page.locator('.workflow-node[aria-current="step"]')
  const currentReveal = page.locator('.workflow-connector.is-current .workflow-link-reveal')
  for (const [index, heading] of headings.slice(1).entries()) {
    await page.getByRole('button', { name: 'Next step' }).click()
    await expect.poll(async () => Number(await currentReveal.getAttribute('width'))).toBeGreaterThan(12)
    const pulse = page.locator('.workflow-connector.is-current .workflow-pulse')
    const offset = () => pulse.evaluate(path => parseFloat(getComputedStyle(path).strokeDashoffset))
    const firstOffset = await offset()
    const firstWidth = Number(await currentReveal.getAttribute('width'))
    expect(firstWidth).toBeLessThan(108)
    await expect(currentReveal).toHaveAttribute('x', '-4')
    await expect.poll(async () => Number(await currentReveal.getAttribute('width'))).toBeGreaterThan(firstWidth)
    expect(await offset()).toBeLessThan(firstOffset)
    await expect(active).toHaveCSS('opacity', '0')
    if (index === 5) await page.screenshot({ path: evidence + '/motion-during.png' })
    await expect(currentReveal).toHaveAttribute('width', '108')
    await expect(active).toHaveCSS('opacity', '1')
    await expect(active.getByRole('heading', { name: heading, exact: true })).toBeVisible()
  }
  const nodes = page.locator('.workflow-node[data-revealed="true"]')
  const positions = await nodes.evaluateAll(elements => elements.map(element => element.getBoundingClientRect().left))
  expect(positions.every((x, index) => index === 0 || x > positions[index - 1])).toBe(true)
  await expect(nodes.last().getByRole('heading')).toHaveText('QA review')
  await expect(page.getByRole('button', { name: 'Finish presentation' })).toBeVisible()
  await page.screenshot({ path: evidence + '/motion-settled.png' })
})
