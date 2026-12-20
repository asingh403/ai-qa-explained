import { expect, test } from '@playwright/test'

const evidence = 'docs/evidence/P4'

for (const theme of ['dark', 'light'] as const) {
  test('P4-T01 through T03 interactive lab in ' + theme, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    await page.goto('/#evaluation')
    const next = page.getByRole('button', { name: 'Next step' })
    const k3 = page.getByRole('button', { name: 'K=3' })
    const k5 = page.getByRole('button', { name: 'K=5' })
    const ranked = page.getByRole('list', { name: 'Ranked references' })
    const metric = (id: string) => page.locator('[data-metric="' + id + '"]')
    await expect(k5).toHaveAttribute('aria-pressed', 'true')
    await expect(ranked.getByRole('listitem')).toHaveCount(6)
    await expect(ranked.locator('[data-included="true"]')).toHaveCount(5)
    await k3.click()
    await expect(ranked.locator('[data-included="true"]')).toHaveCount(3)
    await k5.click()
    await page.screenshot({ path: evidence + '/' + theme + '-step-1.png' })

    await next.click()
    await expect(page.getByRole('heading', { name: 'Repeated ID' })).toBeVisible()
    await expect(page.locator('.draft-result')).toContainText(/PAY-101.*INR 500.*Expected: Reject/s)
    await expect(page.locator('.claim-review')).toHaveCount(0)
    await page.screenshot({ path: evidence + '/' + theme + '-step-2.png' })

    await next.click()
    await expect(metric('precision')).toContainText('60%')
    await expect(metric('precision')).toContainText('3/5')
    await expect(metric('recall')).toContainText('75%')
    await expect(metric('recall')).toContainText('3/4')
    await expect(metric('coverage')).toContainText('50%')
    await expect(metric('coverage')).toContainText('1/2')
    await expect(page.locator('[data-active="true"]')).toHaveCount(185)
    await page.screenshot({ path: evidence + '/' + theme + '-step-3.png' })

    await k3.click()
    await expect(metric('precision')).toContainText('66.7%')
    await expect(metric('precision')).toContainText('2/3')
    await expect(metric('recall')).toContainText('2/4')
    await expect(metric('coverage')).toContainText('1/2')
    await next.click()
    await expect(metric('precision')).toContainText('2/3')
    await expect(metric('recall')).toContainText('2/4')
    await expect(metric('coverage')).toContainText('100%')
    await expect(metric('coverage')).toContainText('2/2')
    await k5.click()
    await expect(metric('coverage')).toContainText('2/2')
    const review = page.getByRole('region', { name: 'Claim-to-evidence review' })
    await expect(review).toContainText(/PAY-101.*Reject.*KB-01/s)
    await expect(review).toContainText(/PAY-102.*Accept.*KB-03/s)
    await expect(review).toContainText('Business correctness')
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(810)
    await page.screenshot({ path: evidence + '/' + theme + '-step-4.png' })

    await page.getByRole('button', { name: 'Deep dive +' }).click()
    await expect(page.getByRole('dialog')).toContainText('Reciprocal rank')
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Previous' }).click()
    await expect(metric('coverage')).toContainText('1/2')
    await k3.click()
    await page.getByRole('button', { name: 'Replay' }).click()
    await expect(ranked).toBeVisible()
    await expect(k3).toHaveAttribute('aria-pressed', 'true')
    await page.getByRole('link', { name: 'Evaluation' }).click()
    await expect(k5).toHaveAttribute('aria-pressed', 'true')
  })
}

test('P4-T02 mobile and projector evaluation layout', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, height] of [[1366, 768], [1920, 1080], [390, 844]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/#evaluation')
    await page.reload()
    const next = page.getByRole('button', { name: 'Next step' })
    await next.click()
    await next.click()
    for (const step of [3, 4]) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      if (width > 390) expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height)
      await page.screenshot({ path: evidence + '/step-' + step + '-' + width + 'x' + height + '.png', fullPage: true })
      if (step === 3) await next.click()
    }
  }
})

test('P4-T01 ranked references animate and settle', async ({ page }) => {
  await page.goto('/#evaluation')
  const first = page.getByRole('list', { name: 'Ranked references' }).getByRole('listitem').first()
  await expect(first).toHaveCSS('opacity', '1')
  await page.getByRole('button', { name: 'Replay' }).click()
  await page.waitForFunction(() => {
    const row = document.querySelector('.ranked-cases li')
    return row && Number(getComputedStyle(row).opacity) < 1
  })
  await page.screenshot({ path: evidence + '/retrieval-during.png' })
  await expect(first).toHaveCSS('opacity', '1')
  await page.screenshot({ path: evidence + '/retrieval-settled.png' })
})
