import { expect, test } from '@playwright/test'
import { scenes } from '../../src/presentation/registry'

const sizes = [[1440,810],[1366,768],[1280,720],[1920,1080],[1024,768],[390,844],[360,800]]
for (const theme of ['dark', 'light']) {
  test('UX-T01,03,04 layout and playback matrix ' + theme, async ({ page }) => {
    test.setTimeout(180000)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    for (const [width,height] of sizes) {
      await page.setViewportSize({ width, height })
      await page.goto('/#transformer')
      await page.locator('h1').waitFor()
      await page.evaluate(() => document.fonts.ready)
      const issues: string[] = []
      let anchors: number[] | undefined
      for (const scene of scenes) {
        for (let step = 1; step <= scene.steps; step++) {
          if (step !== 1 || scene !== scenes[0]) await page.locator('.next-action').click()
          await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(step))
          if (scene.id === 'live-demo' && step === scene.steps) await page.locator('.finish-presentation').waitFor()
          const metrics = await page.evaluate(() => {
            const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
            return [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight,
              rect('.progress').left - rect('.transport').right, rect('.caption').top,
              rect('.control-rail').top, rect('h1').top, rect('.next-action').right,
              ...Array.from(document.querySelectorAll('button, nav a'), el => el.getBoundingClientRect())
                .filter(r => r.width && r.height).map(r => Math.min(r.width, r.height))]
          })
          if (metrics[0] > 0 || (width >= 1024 && (metrics[1] > 1 || metrics[2] < -1))) issues.push(scene.id + step + ' ' + metrics)
          anchors ??= metrics.slice(3, 7)
          if (width >= 1024 && anchors.some((value, i) => Math.abs(value - metrics[i + 3]) > 2)) {
            issues.push(scene.id + step + ' anchor shift ' + metrics.slice(3, 7))
          }
          if (Math.min(...metrics.slice(7)) < 44) issues.push(scene.id + step + ' small control')
          if (width === 1440 || (width === 390 && step === scene.steps)) {
            await page.screenshot({ fullPage: true, path: 'docs/evidence/CR-002/' + 'after/' + [theme,width,scene.id,step].join('-') + '.png' })
          }
        }
      }
      expect.soft(issues, String(width)).toEqual([])
    }
  })
}

test('UX-T02,06,07 mobile page change and dialog position', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/#transformer')
  for (let i = 0; i < 6; i++) await page.locator('.next-action').click()
  await page.getByRole('button', {name:'Deep dive +'}).click()
  expect(await page.getByRole('dialog').evaluate(d => d.scrollTop)).toBe(0)
  await page.keyboard.press('Escape')
  await page.getByRole('button', {name:'Next page'}).click()
  await expect(page.locator('.section-label')).toContainText('02 / 05')
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await page.keyboard.press('Shift+D')
  await page.locator('#demo-url').fill('invalid')
  await page.getByRole('button',{name:'Save'}).click()
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.getByRole('button',{name:'Save'})).toBeInViewport()
  await page.screenshot({ path: 'docs/evidence/CR-002/config-mobile.png' })
})

test('UX-T06 text and track contrast against theme surfaces', async ({ page }) => {
  await page.goto('/')
  await page.locator('h1').waitFor()
  for (const theme of ['dark', 'light']) {
    if (theme === 'light') await page.getByRole('button', { name: 'Switch to light theme' }).click()
    const ratios = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement)
      function luminance(role: string) {
        const rgb = styles.getPropertyValue('--' + role).trim().slice(1)
        const [r,g,b] = [0,2,4].map(i => {
          const c = parseInt(rgb.slice(i, i + 2), 16) / 255
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
        })
        return 0.05 + 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      return ['background','surface','glow'].flatMap(base =>
        ['text','secondary','flow','model','warning','success','error','track'].map(role => {
          const ratio = luminance(role) / luminance(base)
          return { role, base, contrast: Math.max(ratio, 1 / ratio) }
        }))
    })
    for (const {role,base,contrast} of ratios) {
      expect(contrast, [theme,role,base].join(' ')).toBeGreaterThanOrEqual(role === 'track' ? 3 : 4.5)
    }
  }
})
