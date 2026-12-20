import { expect, test } from '@playwright/test'

const evidence = 'docs/evidence/P5'
for (const theme of ['dark', 'light'] as const) {
  test('P5-T01 through T04 outcomes and recovery in ' + theme, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    const remote: string[] = []
    page.on('request', request => {
      if (!request.url().startsWith('http://127.0.0.1:4173/')) remote.push(request.url())
    })
    await page.goto('/#ai-shield')
    const next = page.getByRole('button', { name: 'Next step' })
    const outgoing = page.locator('[data-stream="outgoing"]')
    const progress = page.getByRole('progressbar')
    const controls = page.getByRole('group', { name: 'Moderation scenario' })
    const allowed = controls.getByRole('button', { name: 'Allowed', exact: true })
    const blocked = controls.getByRole('button', { name: 'Blocked', exact: true })
    const unavailable = controls.getByRole('button', { name: 'Unavailable', exact: true })
    await expect(allowed).toHaveAttribute('aria-pressed', 'true')
    await expect(outgoing).toHaveCount(0)
    await expect(page.getByRole('figure', { name: 'AI-Shield Input moderation' })).toBeVisible()
    await page.screenshot({ path: evidence + '/' + theme + '-step-1.png' })

    await next.click()
    await expect(progress).toHaveAttribute('aria-valuenow', '2')
    await expect(outgoing).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Continue to retrieval' })).toBeVisible()
    await page.screenshot({ path: evidence + '/' + theme + '-allowed.png' })

    await blocked.click()
    await expect(outgoing).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Stopped by policy' })).toBeVisible()
    await expect(page.locator('.caption')).toContainText('requires fictional customer identifiers')
    await page.screenshot({ path: evidence + '/' + theme + '-blocked.png' })

    await unavailable.click()
    await expect(outgoing).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Stopped before retrieval' })).toBeVisible()
    await expect(page.locator('.caption')).toContainText('No policy decision was made')
    await expect(page.locator('.shield-moving-signal')).toHaveCount(0)
    await page.screenshot({ path: evidence + '/' + theme + '-unavailable.png' })

    await next.click()
    const positive = page.getByRole('region', { name: 'False positive' })
    await expect(page.getByRole('heading', { name: 'False positive' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'False negative' })).toBeVisible()
    await expect(page.locator('.shield-label-examples section').first().locator('dd')).toHaveText(['Block', 'Allow'])
    await expect(page.locator('.shield-label-examples section').last().locator('dd')).toHaveText(['Allow', 'Block'])
    await expect(positive).toHaveCount(1)
    await page.screenshot({ path: evidence + '/' + theme + '-step-3.png' })

    await page.getByRole('button', { name: 'Deep dive +' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toContainText(/Input moderation.*Output moderation.*Tool-action checks/s)
    await page.screenshot({ path: evidence + '/' + theme + '-deep-dive.png' })
    await page.keyboard.press('Escape')
    await allowed.click()
    await page.getByRole('button', { name: 'Replay' }).click()
    await expect(progress).toHaveAttribute('aria-valuenow', '1')
    await expect(allowed).toHaveAttribute('aria-pressed', 'true')
    await expect(outgoing).toHaveCount(0)
    await next.click()
    await expect(outgoing).toBeVisible()
    expect(remote).toEqual([])
  })
}

test('P5-T01 shield and branches fit the projector and mobile canvas', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, height] of [[1366, 768], [1920, 1080], [390, 844]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/#ai-shield')
    await page.reload()
    await page.getByRole('button', { name: 'Next step' }).click()
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
    }))
    expect(metrics.width).toBe(width)
    if (width >= 1366) expect(metrics.height).toBe(height)
    await page.screenshot({ path: evidence + '/allowed-' + width + 'x' + height + '.png', fullPage: true })
  }
})

test('P5-T02 stopping removes a previously animated outgoing signal', async ({ page }) => {
  await page.goto('/#ai-shield')
  await page.getByRole('button', { name: 'Next step' }).click()
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  const outgoing = page.locator('[data-stream="outgoing"]')
  await expect(outgoing).toHaveAttribute('data-moving', 'true')
  await expect.poll(() => outgoing.evaluate(svg => (svg as SVGSVGElement).getCurrentTime())).toBeGreaterThan(0.3)
  await page.screenshot({ path: evidence + '/allowed-motion.png' })
  await page.getByRole('button', { name: 'Blocked', exact: true }).click()
  await expect(outgoing).toHaveCount(0)
  await expect(page.getByText('No downstream request')).toBeVisible()
  await page.getByRole('button', { name: 'Pause' }).click()
  await expect(page.locator('[data-stream="incoming"]')).toHaveAttribute('data-moving', 'false')
})
