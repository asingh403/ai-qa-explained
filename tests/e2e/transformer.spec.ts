import { expect, test } from '@playwright/test'

const evidence = 'docs/evidence/P2/v3-fix'
const stages = ['agent', 'tokens', 'embeddings', 'attention', 'blocks', 'blocks', 'cycle']
for (const theme of ['dark', 'light'] as const) {
  test('P2-T01 seven stable Transformer steps in ' + theme, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    await page.goto('/')
    for (const [index, stage] of stages.entries()) {
      await expect(page.locator(`[data-stage="${stage}"]`)).toBeVisible()
      const probabilities = page.getByRole('list', { name: 'Illustrative next-token probabilities' })
      if (index < 4) await expect(probabilities).toHaveCount(0)
      else {
        await expect(probabilities).toBeVisible()
        await expect(probabilities.getByRole('listitem')).toHaveText(['Verify56%', 'Submit28%', 'Other16%'])
        await expect(page.getByRole('img', { name: /causal attention followed by a feed-forward network/i })).toBeVisible()
      }
      const projection = page.locator('[data-stage="projection"]')
      if (index === 5) {
        await expect(projection).toContainText('Vocabulary scores')
        await expect(projection).toContainText('Softmax')
        await expect(projection).toContainText('Next-token probabilities')
        await expect(page.locator('.probability-fill').first()).toHaveCSS('transform', 'none')
      } else await expect(projection).toHaveCount(0)
      const appended = page.locator('.context-tokens code').last()
      if (index === 6) {
        await expect(page.locator('.context-tokens code')).toHaveCount(9)
        await expect(appended).toHaveText('Verify')
        await expect(page.locator('.cycle-return')).toContainText('Back through the model')
      } else await expect(appended).toHaveCount(0)
      await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(index + 1))
      await expect(page.locator('.caption')).not.toBeEmpty()
      expect(await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
      }))).toEqual({ width: 1440, height: 810 })
      await page.screenshot({ path: `${evidence}/${theme}-step-${index + 1}.png` })
      if (index < stages.length - 1) await page.getByRole('button', { name: 'Next step' }).click()
    }
    await expect(page.locator('.caption')).toHaveText('How do we know this test is correct?')
    const paths = await page.locator('svg [data-query][data-key]').evaluateAll(elements =>
      elements.map(element => [Number(element.getAttribute('data-key')), Number(element.getAttribute('data-query'))]))
    expect(paths).toHaveLength(36)
    expect(paths.every(([key, query]) => key <= query)).toBe(true)
    await page.getByRole('button', { name: 'Previous' }).click()
    await expect(page.locator('[data-stage="cycle"]')).toHaveCount(0)
    await page.getByRole('button', { name: 'Deep dive +' }).click()
    await expect(page.getByRole('dialog')).toContainText('Query, key, value (Q, K, V)')
    await expect(page.getByRole('table', { name: 'Simulated causal attention weights' }).locator('[data-masked="true"]')).toHaveCount(28)
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Previous' }).click()
    await expect(page.getByRole('list', { name: 'Illustrative next-token probabilities' })).toBeVisible()
    await page.getByRole('button', { name: 'Previous' }).click()
    await expect(page.getByRole('list', { name: 'Illustrative next-token probabilities' })).toHaveCount(0)
    await page.getByRole('button', { name: 'Replay' }).click()
    await expect(page.locator('[data-stage="agent"]')).toBeVisible()
  })
}

test('P2-T01 animated reveal settles and narrow layout remains readable', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: evidence + '/motion-before.png' })
  await page.getByRole('button', { name: 'Next step' }).click()
  await page.waitForFunction(() => {
    const element = document.querySelector('[data-reveal]')
    return element && Number(getComputedStyle(element).opacity) < 1
  })
  await page.screenshot({ path: evidence + '/motion-during.png' })
  await expect(page.locator('[data-reveal]')).toHaveCSS('opacity', '1')
  await page.screenshot({ path: evidence + '/motion-after.png' })
  for (let step = 3; step <= 6; step++) {
    await page.getByRole('button', { name: 'Next step' }).click()
  }
  await page.waitForFunction(() => {
    const bar = document.querySelector('.probability-fill')!
    return bar.getBoundingClientRect().width < Number.parseFloat(getComputedStyle(bar).width) - 1
  })
  await page.waitForFunction(() => {
    const bar = document.querySelector('.probability-fill')!
    return Math.abs(bar.getBoundingClientRect().width - Number.parseFloat(getComputedStyle(bar).width)) < 0.1
  })
  await page.screenshot({ path: evidence + '/motion-probabilities.png' })
  await page.getByRole('button', { name: 'Next step' }).click()
  await expect(page.locator('.appended-token')).toHaveCSS('opacity', '1')
  await page.screenshot({ path: evidence + '/motion-next-context.png' })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [1366, 1920, 390]) {
    const height = width === 1366 ? 768 : width === 1920 ? 1080 : 844
    await page.setViewportSize({ width, height })
    await page.reload()
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1')
    while (Number(await page.getByRole('progressbar').getAttribute('aria-valuenow')) < 5) {
      await page.getByRole('button', { name: 'Next step' }).click()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    if (width > 390) expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height)
    await page.screenshot({ path: `${evidence}/step-5-${width}x${height}.png`, fullPage: true })
    for (const step of [6, 7]) {
      await page.getByRole('button', { name: 'Next step' }).click()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      if (width > 390) expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height)
      await page.screenshot({ path: `${evidence}/step-${step}-${width}x${height}.png`, fullPage: true })
    }
    await page.getByRole('link', { name: 'Transformer' }).count().then(async count => {
      if (count) await page.getByRole('link', { name: 'Transformer' }).click()
    })
  }
})
