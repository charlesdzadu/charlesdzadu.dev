import { test, expect } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { origin, routes, redirects, workPath, projects } from '../../shared/site'

for (const path of routes) {
  test('public page ' + path, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (log) => {
      if (log.type() === 'error') errors.push(log.text())
    })
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    if (path.endsWith('/contact')) {
      await expect(page.locator('.contact-controls')).toBeVisible()
      await expect(page.locator('main .art, main canvas, main .wordmark')).toHaveCount(0)
    } else {
      await page.waitForFunction(() => {
        const canvas = document.querySelector('canvas')
        return canvas && canvas.width !== 300
      })
      await expect(page.locator('.art a')).toBeVisible()
      await expect(page.locator('canvas')).toBeVisible()
    }
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/fr') ? 'fr' : 'en')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('body')).not.toContainText(/Lomé|UTC\+0/)
    await expect(page.locator('.tools .arrow.back')).toHaveCount(0)
    const home = path.startsWith('/fr') ? '/fr' : '/'
    const back = page.locator('header .home-link')
    if (path === home) {
      await expect(back).toHaveCount(0)
    } else {
      await expect(back).toHaveAttribute('href', home)
      await expect(back).toHaveText(home === '/fr' ? 'Accueil' : 'Home')
    }
    await expect(page.locator('[rel="canonical"]')).toHaveAttribute('href', origin + path)
    await expect(page.locator('[rel="alternate"][hreflang]')).toHaveCount(3)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\/dzadu\.dev\/images\/share\/.+\.jpg$/,
    )
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: width < 400 ? 760 : 900 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      await expect(page.locator('h1')).toBeVisible()
      if (path !== home) await expect(back).toBeInViewport()
    }
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(audit.violations.map((x) => [x.id, x.nodes.map((n) => n.target)])).toEqual([])
    expect(errors).toEqual([])
  })
}

test('the header returns to the localized homepage from a case study and Edith', async ({ page }) => {
  const back = page.locator('header .home-link')
  await page.goto(workPath + '#role')
  await back.click()
  await expect(page).toHaveURL('/')
  await expect(back).toHaveCount(0)

  await page.setViewportSize({ width: 320, height: 680 })
  await page.goto('/fr#edith-mobile')
  await expect(back).toHaveText('Accueil')
  await back.click()
  await expect(page).toHaveURL('/fr')
  await expect(back).toHaveCount(0)
  await expect(page.locator('.voice').first()).toBeFocused()
})

test('deep links, history, language and next project', async ({ page }) => {
  await page.goto('/')
  await page.locator('.primary').click()
  await expect(page).toHaveURL(workPath)
  await page.getByRole('link', { name: 'Engineering', exact: true }).click()
  await expect(page.locator('#engineering')).toBeVisible()
  await page.locator('.permission-example summary').click()
  await expect(page.locator('.permission-example p')).toContainText('payroll')
  await page.locator('.language').click()
  await expect(page).toHaveURL('/fr' + workPath + '#engineering')
  await expect(page.locator('#engineering')).toContainText('droits')
  await page.reload()
  await expect(page.locator('#product')).toBeHidden()
  await page.locator('.lenses a').last().click()
  await expect(page.locator('#role')).toBeVisible()
  await page.goBack()
  await expect(page.locator('#engineering')).toBeVisible()
  await page.goForward()
  await page.locator('.tools a').first().click()
  await expect(page.locator('h1')).toHaveText('KORAX')
  await page.locator('.foot a').last().click()
  await expect(page.locator('h1')).toHaveText('La Gourmette')
  await page.locator('.desktop-links a').last().click()
  await expect(page.locator('.mail')).toHaveAttribute('href', 'mailto:charles@dzadu.dev')
})

test('Edith opens by keyboard, changes topic and restores focus', async ({ page }) => {
  await page.goto('/')
  await page.locator('.voice').first().press('Enter')
  await expect(page.locator('.portrait')).toHaveCSS('opacity', '1')
  await expect(page.locator('h1')).toBeFocused()
  await page.locator('.lenses a').nth(1).click()
  await expect(page.locator('.prose')).toContainText('KORAX')
  await page.keyboard.press('Escape')
  await expect(page.locator('.voice').first()).toBeFocused()
  await expect(page.locator('.portrait')).toHaveCSS('opacity', '0')
  await page.locator('.art a').click()
  await page.locator('.lenses a').last().click()
  await page.locator('.language').click()
  await expect(page).toHaveURL('/fr#edith-ai')
  await page.locator('.tools a').first().click()
  await expect(page).toHaveURL('/fr' + workPath + '#engineering')
})

test('motion reverses without restarting and leaves a still frame', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.locator('.art a').click()
  await page.waitForFunction(() => {
    const n = document.querySelector<HTMLImageElement>('.portrait')
    return n && Number(n.style.opacity) > 0.05 && Number(n.style.opacity) < 0.95
  })
  await page.keyboard.press('Escape')
  await expect(page.locator('.portrait')).toHaveCSS('opacity', '0')
  const snapshot = () =>
    page.locator('canvas').evaluate((el) => (el as HTMLCanvasElement).toDataURL().slice(-500))
  await page.waitForTimeout(1700)
  const before = await snapshot()
  await page.waitForTimeout(140)
  expect(await snapshot()).toBe(before)
})

test('a missing portrait does not block an answer or case study', async ({ page }) => {
  await page.route('**/images/charles-*.webp', (r) => r.abort())
  await page.goto('/#edith-mobile')
  await expect(page.locator('.prose')).toContainText('KORAX')
  await expect(page.locator('.portrait')).toBeHidden()
  await page.locator('.tools a').first().click()
  await expect(page).toHaveURL('/work/korax#engineering')
})

test('mobile navigation supports keyboard and touch-sized controls', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 })
  await page.goto('/fr')
  const menu = page.locator('.mobile-menu summary')
  await menu.press('Enter')
  await expect(page.locator('.mobile-menu nav')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.locator('.mobile-menu nav a').nth(1).click()
  await expect(page).toHaveURL('/fr/lab')
  await page.locator('.experiment summary').click()
  await expect(page.locator('.experiment .prose')).toContainText('22')
  // Observe the frame in which a resize is delivered, before a deferred paint can mask a blank canvas.
  const painted = await page.evaluate(async () => {
    const canvas = document.querySelector('canvas')!
    const ctx = canvas.getContext('2d')!
    await document.fonts.ready
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    return new Promise<boolean>((resolve) => {
      const observer = new ResizeObserver(() => {
        observer.disconnect()
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
        resolve(pixels.some((value, index) => index % 4 === 3 && value > 0))
      })
      observer.observe(canvas)
      canvas.style.height = '90%'
    })
  })
  expect(painted).toBe(true)
})

test('without JavaScript the site exposes the full case and guided text', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  await page.goto('/')
  await page.locator('.voice').first().click()
  await expect(page.locator('.plain-answers')).toBeVisible()
  for (const project of projects) {
    await page.goto('/work/' + project.slug)
    await expect(page.locator('.perspectives section:visible')).toHaveCount(3)
    await expect(page.locator('.still')).toBeVisible()
  }
  await page.close()
})

test('published paths, robots, sitemap and missing slugs', async ({ request }) => {
  for (const [from, to] of Object.entries(redirects)) {
    const r = await request.get(from, { maxRedirects: 0 })
    expect(r.status()).toBe(301)
    expect(r.headers().location).toBe(to)
  }
  const map = await (await request.get('/sitemap.xml')).text()
  expect(map.match(/<loc>/g)).toHaveLength(routes.length)
  for (const path of routes) expect(map).toContain('<loc>' + origin + path + '</loc>')
  expect(await (await request.get('/robots.txt')).text()).toContain(origin + '/sitemap.xml')
  const missing = await request.get('/fr/work/missing', { headers: { accept: 'text/html' } })
  expect(missing.status()).toBe(404)
  expect(await missing.text()).toContain('Page introuvable')
})
