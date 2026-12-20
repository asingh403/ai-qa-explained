import { expect, test } from '@playwright/test'
import { scenes } from '../../src/presentation/registry'

test('P1-T01 routes, history, local assets and demo boundary', async ({ page, context }) => {
  const issues: string[] = []
  const unexpected: string[] = []
  page.on('pageerror', error => issues.push(error.message))
  page.on('console', message => { if (message.type() === 'error') issues.push(message.text()) })
  page.on('request', request => {
    if (!request.url().startsWith('http://127.0.0.1:4173/')) unexpected.push(request.url())
  })
  await page.goto('/#missing')
  await expect(page).toHaveURL(/#transformer$/)
  const nav = page.getByRole('navigation', { name: 'Presentation pages' })
  await expect(nav.getByRole('link')).toHaveText(scenes.map(scene => scene.label))
  for (const scene of scenes) {
    await nav.getByRole('link', { name: scene.label }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(scene.title)
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuemax', String(scene.steps))
  }
  const history = await page.evaluate(() => window.history.length)
  await page.getByRole('button', { name: 'Next step' }).click()
  expect(await page.evaluate(() => window.history.length)).toBe(history)
  await page.reload()
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1')
  await page.goBack()
  await expect(page).toHaveURL(/#ai-shield$/)
  await page.goForward()
  await expect(page).toHaveURL(/#live-demo$/)
  for (let index = 1; index < 7; index++) await page.getByRole('button', { name: 'Next step' }).click()
  await expect(page.getByRole('button', { name: 'Finish presentation' })).toBeVisible()
  expect(context.pages()).toHaveLength(1)
  expect(issues).toEqual([])
  expect(unexpected).toEqual([])
  expect(await page.evaluate(async () => {
    await document.fonts.ready
    return [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family).sort()
  })).toEqual(['Bricolage Grotesque', 'Chivo Mono', 'DM Sans'])
})

test('CR-006 browser icons load locally and decode', async ({ page }) => {
  await page.goto('/')
  const icons = await page.locator('link[rel="icon"]').evaluateAll(async links =>
    Promise.all(links.map(async link => {
      const url = new URL((link as HTMLLinkElement).href)
      const image = new Image()
      image.src = url.href
      await image.decode()
      return [url.origin === location.origin, url.pathname.split('/').pop(), image.naturalWidth > 0]
    })))
  expect(icons).toEqual([[true, 'favicon.ico', true], [true, 'favicon.svg', true]])
})
