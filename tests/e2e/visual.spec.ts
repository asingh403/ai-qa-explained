import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const base = 'docs/evidence/P1'
const cases = [
  { name: 'transformer', width: 1440, height: 810 },
  { name: 'testing', width: 1440, height: 810 },
  { name: 'evaluation', width: 1440, height: 810, step: 3 },
  { name: 'ai-shield', width: 1440, height: 810 },
  { name: 'live-demo', width: 1440, height: 810, step: 7 },
  { name: 'transformer', width: 1366, height: 768 },
  { name: 'transformer', width: 1920, height: 1080 },
  { name: 'testing', width: 390, height: 844 },
  { name: 'transformer', width: 1440, height: 810, overlay: 'deep-dive' },
  { name: 'transformer', width: 390, height: 844, overlay: 'mobile-menu' },
] as const

for (const theme of ['dark', 'light'] as const) {
  test('P1-T03 visual matrix, ' + theme, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    mkdirSync(base + '/screenshots', { recursive: true })
    for (const entry of cases) {
      const { name, width, height } = entry
      const step = 'step' in entry ? entry.step : 1
      const overlay = 'overlay' in entry ? entry.overlay : undefined
      await page.setViewportSize({ width, height })
      await page.goto('/#' + name)
      for (let index = 1; index < step; index++) await page.getByRole('button', { name: 'Next step' }).click()
      if (overlay === 'deep-dive') await page.getByRole('button', { name: 'Deep dive +' }).click()
      if (overlay === 'mobile-menu') await page.getByRole('button', { name: 'Pages' }).click()
      await page.evaluate(() => document.fonts.ready)
      const layout = await page.evaluate(() => {
        const region = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
        return {
          scrollWidth: document.documentElement.scrollWidth,
          headingEnds: region('.scene-heading').bottom,
          stageStarts: region('.scene-viewport').top,
          captionEnds: region('.caption').bottom,
          controlsStart: region('.control-rail').top,
          controlsEnd: region('.control-rail').bottom,
        }
      })
      expect(layout.scrollWidth).toBeLessThanOrEqual(width)
      expect(layout.headingEnds).toBeLessThanOrEqual(layout.stageStarts + 1)
      expect(layout.captionEnds).toBeLessThanOrEqual(layout.controlsStart + 1)
      if (width >= 768) expect(layout.controlsEnd).toBeLessThanOrEqual(height + 1)
      const filename = [overlay ?? name, theme, width + 'x' + height, 'step0' + step].join('-')
      await page.screenshot({ path: base + '/screenshots/' + filename + '.png', fullPage: true })
      if (overlay === 'deep-dive') await page.getByRole('button', { name: 'Close' }).click()
    }
  })
}

test('P1-S03, S06 and S07 motion sequence', async ({ page }) => {
  mkdirSync(base + '/motion', { recursive: true })
  await page.goto('/#live-demo')
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: base + '/motion/playback-before.png' })
  await page.getByRole('button', { name: 'Next step' }).evaluate(element => (element as HTMLElement).click())
  await page.waitForFunction(() => {
    const opacity = Number(getComputedStyle(document.querySelector('.workflow-node[aria-current="step"]')!).opacity)
    return opacity > 0.55 && opacity < 1
  })
  const active = page.locator('.workflow-node[aria-current="step"]')
  const opacity = await active.evaluate(element => Number(getComputedStyle(element).opacity))
  expect(opacity).toBeLessThan(1)
  await page.screenshot({ path: base + '/motion/playback-during.png' })
  await expect(active).toHaveCSS('opacity', '1')
  await page.screenshot({ path: base + '/motion/playback-after.png' })
  await page.getByRole('button', { name: 'Replay' }).click()
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1')
  await page.getByRole('button', { name: 'Pause' }).click()
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible()
  await page.screenshot({ path: base + '/motion/playback-paused.png' })
})
