import { expect, test } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

test.use({ reducedMotion: 'no-preference' })

test('a thread stays attached while dragging both ways and only commits on release', async ({ page }) => {
  const media: string[] = []
  page.on('request', (req) => {
    if (/charles-.*webp|fil-portrait|\.mp4/.test(req.url())) media.push(req.url())
  })
  await page.goto('/')
  const canvas = page.locator('.fil-link canvas.painted')
  await expect(canvas).toBeVisible()
  const r = (await canvas.boundingBox())!
  const move = (x: number) => page.mouse.move(r.x + x * r.width, r.y + 0.43 * r.height, { steps: 4 })
  const current = async () => Number(await canvas.getAttribute('data-progress'))
  await move(0.26)
  await page.mouse.down()
  await move(0.51)
  await expect.poll(current).toBeGreaterThan(400)
  expect(await current()).toBeLessThan(700)
  const id = page.locator('.fil-sample span').first()
  await expect(id).toHaveText(/^Thread \d{4}$/)
  const chosen = await id.textContent()
  await move(0.32)
  await expect.poll(current).toBeLessThan(125)
  await move(0.71)
  await expect.poll(current).toBe(1000)
  await expect(id).toHaveText(chosen!)
  await expect(page).toHaveURL('/')
  await page.mouse.up()
  await expect(page).toHaveURL('/#edith')
  await expect(page.locator('h1')).toBeFocused()
  await expect(canvas).toHaveAttribute('data-progress', '1000')
  await page.getByRole('button', { name: 'Listen', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Listen', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  expect(audit.violations.map((v) => v.id)).toEqual([])
  await page.goBack()
  await expect(page).toHaveURL('/')
  await expect(canvas).toHaveAttribute('data-progress', '0')
  await expect(page.locator('.fil-link')).toBeFocused()
  expect(media).toEqual([])
})

test('an automatic reveal reverses on Escape and Pause actually freezes the drawing', async ({ page }) => {
  await page.goto('/')
  const canvas = page.locator('canvas.painted')
  await expect(canvas).toBeVisible()
  await page.locator('.voice').click()
  await page.waitForFunction(() => {
    const n = Number(document.querySelector('canvas')?.dataset.progress)
    return n > 120 && n < 870
  })
  await page.keyboard.press('Escape')
  await expect(canvas).toHaveAttribute('data-progress', '0')
  await page.getByRole('button', { name: 'Pause animation' }).click()
  await expect(page.getByRole('button', { name: 'Resume animation' })).toBeVisible()
  const pixels = () => canvas.evaluate((el) => (el as HTMLCanvasElement).toDataURL().slice(-900))
  await page.waitForTimeout(150)
  const before = await pixels()
  await page.waitForTimeout(230)
  expect(await pixels()).toBe(before)
  await page.getByRole('button', { name: 'Resume animation' }).click()
  await expect.poll(pixels).not.toBe(before)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.fil-tools')).toBeHidden()
  await page.locator('.fil-link').press('Enter')
  await expect(canvas).toHaveAttribute('data-progress', '1000')
  await expect(page.locator('.art img')).toHaveCount(0)
})

test('touch dragging in French preserves the stage, navigation and language', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference',
  })
  await page.goto('/fr')
  const canvas = page.locator('canvas.painted')
  await expect(page.getByText('Tirez un fil')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const box = (await canvas.boundingBox())!
  const dev = await page.context().newCDPSession(page)
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', x?: number) =>
    dev.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: x ? [{ x: box.x + x * box.width, y: box.y + 0.45 * box.height, id: 1 }] : [],
    })
  await touch('touchStart', 0.23)
  await touch('touchMove', 0.48)
  await expect(page.locator('.fil-sample')).toBeVisible()
  await touch('touchCancel')
  await expect(canvas).toHaveAttribute('data-progress', '0')
  await touch('touchStart', 0.25)
  await touch('touchMove', 0.54)
  await touch('touchMove', 0.74)
  await touch('touchEnd')
  await expect(page).toHaveURL('/fr#edith')
  await expect(canvas).toHaveAttribute('data-progress', '1000')
  await expect(page.getByRole('button', { name: 'Écoute' })).toBeVisible()
  const after = (await canvas.boundingBox())!
  expect(Math.abs(after.y - box.y)).toBeLessThan(2)
  expect(Math.abs(after.width - box.width)).toBeLessThan(2)
  await page.locator('.lenses a').last().tap()
  await expect(page).toHaveURL('/fr#edith-ai')
  await page.locator('.language').tap()
  await expect(page).toHaveURL('/#edith-ai')
  await expect(page.locator('canvas.painted')).toHaveAttribute('data-progress', '1000')
  await page.close()
})
