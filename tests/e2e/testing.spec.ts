import { expect, test } from '@playwright/test'

const evidence = 'docs/evidence/P3'

for (const theme of ['dark', 'light'] as const) {
  test('P3-T01 and P3-T02 four Testing states in ' + theme, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    const remote: string[] = []
    const errors: string[] = []
    page.on('request', request => {
      if (!request.url().startsWith('http://127.0.0.1:4173/')) remote.push(request.url())
    })
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/#testing')
    const progress = page.getByRole('progressbar')
    const answers = page.getByRole('list', { name: 'Three illustrative answers' })
    const verdicts = page.locator('.testing-answers .testing-verdict')
    const next = page.getByRole('button', { name: 'Next step' })
    const previous = page.getByRole('button', { name: 'Previous' })
    await expect(progress).toHaveAttribute('aria-valuenow', '1')
    await expect(answers).toHaveCount(0)
    await expect(page.locator('.branch-line')).toHaveCount(1)
    await page.screenshot({ path: evidence + '/' + theme + '-step-1.png' })

    await next.click()
    await expect(answers.getByRole('listitem')).toHaveCount(3)
    await expect(verdicts).toHaveCount(0)
    await expect(page.locator('.testing-branch[data-tone="neutral"]')).toHaveCount(3)
    await expect(page.locator('.caption')).not.toContainText('Fictional rule')
    await page.getByRole('button', { name: 'Deep dive +' }).click()
    await expect(page.getByRole('dialog')).not.toContainText(/PAY-|same amount|Fictional rule/)
    await page.keyboard.press('Escape')
    await page.screenshot({ path: evidence + '/' + theme + '-step-2.png' })

    await next.click()
    await expect(progress).toHaveAttribute('aria-valuenow', '3')
    await expect(verdicts).toHaveText(['Supported', 'Incomplete', 'Incorrect'])
    await expect(page.locator('.testing-answers mark')).toHaveText([
      'repeated payment ID', 'Check for duplicate payments', 'same amount',
    ])
    await expect(answers.getByRole('listitem').first()).toContainText('submit PAY-101 (INR 500). Expect rejection.')
    await expect(answers.getByRole('listitem').last()).toContainText('submit PAY-102 (INR 500). Expect rejection.')
    await expect(page.locator('.caption')).toContainText('Allow a new ID with the same amount')
    const layout = await page.evaluate(() => {
      const source = document.querySelector('.testing-source')!.getBoundingClientRect()
      const branches = document.querySelector('.testing-branches')!.getBoundingClientRect()
      const answers = document.querySelector('.testing-answers')!.getBoundingClientRect()
      const rows = Array.from(document.querySelectorAll('.testing-answers li'), row => row.getBoundingClientRect())
      return {
        width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
        ordered: source.right <= branches.left + 1 && branches.right <= answers.left + 1,
        aligned: rows.every((row, index) => Math.abs((row.top + row.height / 2) -
          (branches.top + branches.height * (index + 0.5) / 3)) < 2),
      }
    })
    expect(layout).toEqual({ width: 1440, height: 810, ordered: true, aligned: true })
    await page.screenshot({ path: evidence + '/' + theme + '-step-3.png' })

    await next.click()
    await expect(page.locator('.testing-baseline')).toContainText('reset to accepted PAY-101')
    await expect(page.locator('.testing-assertion')).toHaveCount(2)
    await expect(page.locator('.testing-assertion').first()).toContainText(/PAY-101.*Expect reject/)
    await expect(page.locator('.testing-assertion').last()).toContainText(/PAY-102.*Expect accept/)
    await expect(page.locator('.testing-human')).toContainText('Semantic or human review')
    await expect(page.locator('.caption')).toContainText('Different wording alone')
    await page.screenshot({ path: evidence + '/' + theme + '-step-4.png' })

    await previous.click()
    await previous.click()
    await expect(verdicts).toHaveCount(0)
    await page.getByRole('button', { name: 'Replay' }).click()
    await expect(progress).toHaveAttribute('aria-valuenow', '1')
    await expect(answers).toHaveCount(0)
    expect(remote).toEqual([])
    expect(errors).toEqual([])
  })
}

test('P3-T02 tight projector, full HD and mobile verdict layouts', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, height] of [[1366, 768], [1920, 1080], [390, 844]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/#testing')
    await page.reload()
    const next = page.getByRole('button', { name: 'Next step' })
    await next.click()
    await next.click()
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '3')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    if (width >= 1366) expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height)
    await page.screenshot({ path: evidence + '/step-3-' + width + 'x' + height + '.png', fullPage: true })
  }
})

test('P3-T01 branches animate then settle', async ({ page }) => {
  await page.goto('/#testing')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: evidence + '/motion-before.png' })
  await page.getByRole('button', { name: 'Next step' }).click()
  await page.waitForFunction(() => [...document.querySelectorAll('.branch-line')].some(
    path => Number.parseFloat(getComputedStyle(path).strokeDashoffset) > 0))
  await page.screenshot({ path: evidence + '/motion-during.png' })
  await expect(page.locator('.branch-line').first()).toHaveCSS('stroke-dashoffset', '0px')
  await page.getByRole('button', { name: 'Next step' }).click()
  await expect(page.locator('.testing-answers li').last()).toHaveCSS('opacity', '1')
  await page.screenshot({ path: evidence + '/motion-after.png' })
})

test('P3-T01 signals repeat while playing and stop on pause or reduced motion', async ({ page }) => {
  await page.goto('/#testing')
  await page.getByRole('button', { name: 'Next step' }).click()
  const diagram = page.locator('.testing-branches')
  const progress = page.getByRole('progressbar')
  const animationsPaused = () => diagram.evaluate(svg => (svg as SVGSVGElement).animationsPaused())
  const animationTime = () => diagram.evaluate(svg => (svg as SVGSVGElement).getCurrentTime())
  await expect(diagram).toHaveAttribute('data-flowing', 'false')
  expect(await animationsPaused()).toBe(true)
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  await expect(diagram).toHaveAttribute('data-flowing', 'true')
  const signal = diagram.locator('.branch-signal').first()
  const signalX = () => signal.evaluate(circle => (circle as SVGCircleElement).getCTM()?.e ?? 0)
  const initialX = await signalX()
  await expect.poll(signalX).toBeGreaterThan(initialX + 20)
  await expect.poll(animationTime, { timeout: 6000 }).toBeGreaterThan(3.4)
  await expect(progress).toHaveAttribute('aria-valuenow', '2')
  await page.screenshot({ path: evidence + '/slower-signals-playing.png' })
  await page.getByRole('button', { name: 'Pause' }).click()
  expect(await animationsPaused()).toBe(true)
  const pausedTime = await animationTime()
  await page.waitForTimeout(200)
  expect(await animationTime()).toBe(pausedTime)
  await page.screenshot({ path: evidence + '/slower-signals-paused.png' })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  await expect(diagram.locator('.branch-signal')).toHaveCount(0)
  await expect(progress).toHaveAttribute('aria-valuenow', '3', { timeout: 6000 })
})
