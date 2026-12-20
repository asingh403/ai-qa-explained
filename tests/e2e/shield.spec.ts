import { expect, test } from '@playwright/test'
import { scenarioIds, shieldScenarios } from '../../src/scenes/shield/fixture'

const evidence = 'docs/evidence/CR-007/'
const hotspot = '.shield-hotspot'
const outgoing = '[data-stream="outgoing"]'
for (const theme of ['dark', 'light']) {
  test('CR007 TC01–12,15,19 scenarios and labels ' + theme, async ({page}) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(value => localStorage.setItem('ai-qa-explained.theme', value), theme)
    const remote: string[] = []
    page.on('request', req => { if (!req.url().startsWith('http://127.0.0.1:4173/')) remote.push(req.url()) })
    await page.goto('/#ai-shield')
    const snap = (name:string) => page.screenshot({path:evidence + theme + '-' + name + '.png'})
    const trigger = page.locator(hotspot)
    await trigger.hover()
    await expect(page.getByRole('tooltip')).toBeVisible()
    await snap('hotspot')
    const dialog = page.getByRole('dialog')
    for(const id of scenarioIds) {
      const scenario = shieldScenarios[id]
      await trigger.click()
      await expect(dialog.locator('tbody tr')).toHaveCount(4)
      await expect(dialog.getByText(/unavailable/i)).toHaveCount(0)
      await expect(dialog.locator('tbody [aria-pressed="true"]')).toHaveCount(1)
      if(id === 'allowed') await snap('overlay')
      await dialog.getByText(scenario.decision, {exact:true}).click()
      await expect(dialog).toHaveCount(0)
      await expect(trigger).toBeFocused()
      await expect(page.locator('.shield-controls [aria-pressed="true"]')).toHaveText(scenario.label)
      await expect(page.locator('.caption')).toHaveText(scenario.footer)
      await expect(page.locator('.progress')).toHaveAttribute('aria-valuenow','2')
      await expect(page.locator(outgoing)).toHaveCount(id === 'allowed' || id === 'pii-detected' ? 1 : 0)
      await expect(page.locator('.shield-destination h2')).toHaveText(scenario.action)
      if(id === 'pii-detected') {
        await expect(page.locator('.shield-clean')).toHaveText('Generate payment test cases for customer [REDACTED], email [REDACTED].')
        await expect(page.locator('.shield-original')).toHaveCount(0)
      }
      await page.mouse.move(0,0)
      await snap(id)
    }
    await page.getByRole('button',{name:'Next step'}).click()
    await expect(page.locator('.shield-label-examples dd')).toHaveText(['Block','Allow','Allow','Block'])
    await snap('review')
    await page.getByRole('button',{name:'Deep dive +'}).click()
    await expect(dialog).toContainText(/Input moderation.*Output moderation.*Tool-action checks/s)
    await page.keyboard.press('Escape')
    await page.getByRole('button',{name:'Allowed',exact:true}).click()
    await page.getByRole('button',{name:'Replay'}).click()
    await expect(page.locator('.progress')).toHaveAttribute('aria-valuenow','1')
    await expect(page.locator(outgoing)).toHaveCount(0)
    await page.getByRole('button',{name:'Next step'}).click()
    await expect(page.locator(outgoing)).toBeVisible()
    expect(remote).toEqual([])
  })
}

test('CR007 TC13–16 keyboard, dismissal and fullscreen',async({page})=>{
  await page.goto('/#ai-shield')
  await page.getByRole('button',{name:'Enter fullscreen'}).click()
  await page.getByRole('button',{name:'Play',exact:true}).click()
  const trigger=page.locator(hotspot)
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog=page.getByRole('dialog')
  await expect(dialog.locator('[aria-pressed=true]')).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Tab')
  await expect(dialog.locator('button:focus')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(page.getByRole('button',{name:'Pause'})).toBeVisible()
  await expect(page.locator('.progress')).toHaveAttribute('aria-valuenow','1')
  await expect(page.getByRole('button',{name:'Exit fullscreen'})).toBeVisible()
  await trigger.click()
  await page.mouse.click(4,4)
  await expect(dialog).toHaveCount(0)
  await trigger.click()
  await dialog.getByRole('button',{name:'Close scenarios'}).click()
  await expect(trigger).toBeFocused()
  await trigger.press('Space')
  await dialog.getByRole('button',{name:'Prompt Injection'}).press('Enter')
  await expect(dialog).toHaveCount(0)
  await expect(page.locator(outgoing)).toHaveCount(0)
  await expect(page.getByRole('button',{name:'Play',exact:true})).toBeVisible()
})

test('CR007 TC05–10,17,18 motion cleanup',async({page})=>{
  await page.goto('/#ai-shield')
  const choose = (name:string) => page.locator('.shield-controls').getByText(name,{exact:true}).click()
  for(const theme of ['dark','light']) {
    if(theme==='light') await page.getByRole('button',{name:'Switch to light theme'}).click()
    await choose('PII Detected')
    await expect(page.locator('.shield-original')).toHaveCSS('opacity','1')
    await expect(page.locator(outgoing)).toHaveCSS('opacity','0')
    await page.screenshot({path:evidence+theme+'-before.png'})
    await expect(page.locator(outgoing)).toHaveCSS('opacity','1')
    await expect(page.locator('.shield-clean')).toHaveCSS('opacity','1')
    await page.screenshot({path:evidence+theme+'-passing.png'})
  }
  for(const name of ['Prompt Injection','Unsupported Domain']) {
    await choose(name)
    await expect(page.locator(outgoing)).toHaveCount(0)
    await page.waitForFunction(()=> {
      const dot=document.querySelector('.shield-impact circle')
      return dot && Number(getComputedStyle(dot).opacity)>0 && Number(getComputedStyle(dot).opacity)<0.9
    })
    await page.screenshot({path:evidence+name.split(' ')[0]+'.png'})
  }
  for(const id of scenarioIds) await choose(shieldScenarios[id].label)
  await page.waitForTimeout(2800)
  await expect(page.locator('.shield-clean, [data-stream="outgoing"]')).toHaveCount(0)
  await expect(page.locator('.shield-impact')).toHaveCount(1)
})

test('CR007 TC15 responsive shield and table',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/#ai-shield')
  for(const [width,height] of [[1440,810],[1366,768],[1280,720],[1920,1080],[1024,768],[390,844],[360,800]]){
    await page.setViewportSize({width,height})
    await page.locator(hotspot).click()
    expect(await page.locator('.scenario-dialog').evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1)
    if(width===390) await page.screenshot({path:evidence+'mobile.png'})
    await page.keyboard.press('Escape')
    for(const id of scenarioIds){
      await page.locator('.shield-controls').getByText(shieldScenarios[id].label,{exact:true}).click()
      const size=await page.evaluate(()=>[document.documentElement.scrollWidth, document.documentElement.scrollHeight])
      expect.soft(size[0],id+width).toBe(width)
      if(width>=1024) expect.soft(size[1],id+width).toBe(height)
    }
  }
})

test.describe('CR007 touch', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })
  test('select and reopen the last row with the close button visible', async ({page}) => {
    await page.goto('/#ai-shield')
    const trigger = page.locator(hotspot)
    await trigger.tap()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('button', {name:'Unsupported Domain'}).tap()
    await expect(dialog).toHaveCount(0)
    await trigger.tap()
    const close = dialog.getByRole('button',{name:'Close scenarios'})
    await expect(close).toBeInViewport()
    await expect(dialog.getByRole('heading')).toBeInViewport()
    await dialog.evaluate(el => { el.scrollTop = el.scrollHeight })
    await expect(close).toBeInViewport()
    await close.tap()
    await expect(dialog).toHaveCount(0)
  })
})

test('CR007 TC02,13,19 explorer freezes the decision and remaining autoplay time', async ({page}) => {
  await page.goto('/#ai-shield')
  const trigger = page.locator(hotspot)
  expect(await trigger.evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('shield-ripple')
  await page.locator('.shield-controls').getByText('PII Detected').click()
  await page.getByRole('button', {name:'Play', exact:true}).click()
  await trigger.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.waitForTimeout(8200)
  await expect(page.locator('.shield-original')).toHaveCSS('opacity','1')
  await expect(page.locator(outgoing)).toHaveCSS('opacity','0')
  await expect(page.locator('.progress')).toHaveAttribute('aria-valuenow','2')
  await page.keyboard.press('Escape')
  await expect(page.locator('.shield-clean')).toHaveCSS('opacity','1')
  await expect(page.locator(outgoing)).toHaveCSS('opacity','1')
  await expect(page.locator('.progress')).toHaveAttribute('aria-valuenow','3',{timeout:9000})
})
