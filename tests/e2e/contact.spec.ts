import { test, expect } from '@playwright/test'
import { contact, origin, workPath } from '../../shared/site'
import { AxeBuilder } from '@axe-core/playwright'

const profiles = [contact.linkedin, contact.github, contact.twitter]

for (const french of [false, true]) {
  const base = french ? '/fr/contact' : '/contact'
  const values = {
    email: 'charles@dzadu.dev',
    name: 'Charles Dzadu',
    role: french ? 'Développeur' : 'Developer',
    socials: '@CharlesDzadu',
    website: 'dzadu.dev',
  }
  test('spells and copies each identity at ' + base, async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (text: string) => {
            document.body.dataset.copied = text
          },
        },
      })
    })
    await page.goto(base)
    await page.evaluate(() => document.fonts.ready)
    const content = page.locator('.contact-page')
    await expect(content.getByRole('heading', { level: 1 })).toHaveText('Contact · Charles Dzadu')
    await expect(content.locator('.contact-card, .card-heading')).toHaveCount(0)
    await expect(content).toHaveCSS('box-shadow', 'none')
    await expect(content).toHaveCSS('border-top-width', '0px')
    await expect(content).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    await expect(content.locator('.annotation')).toHaveText(
      french ? ['Prénom', 'Nom', 'Métier'] : ['First name', 'Last name', 'Day job'],
    )
    for (const [mode, value] of Object.entries(values)) {
      const button = content.locator('[data-view="' + mode + '"]')
      await button.click()
      await expect(button).toHaveAttribute('aria-pressed', 'true')
      await expect(page).toHaveURL(base + (mode === 'email' ? '' : '#' + mode))
      const text = await content.locator('[data-piece]').allTextContents()
      expect(text.join(mode === 'name' ? ' ' : '')).toBe(value)
      await content.locator('.copy-value').click()
      await expect(page.locator('body')).toHaveAttribute('data-copied', value)
      await expect(content.getByRole('status')).toHaveText(french ? 'Copié' : 'Copied')
      if (mode === 'socials' || mode === 'email') {
        const links = await content
          .locator('.social-links a')
          .evaluateAll((links) => links.map((a) => a.getAttribute('href')))
        expect(links).toEqual(profiles)
      }
      for (const width of [1440, 768, 390, 320]) {
        await page.setViewportSize({ width, height: width > 600 ? 900 : 760 })
        const valid = await content.evaluate((el) => {
          const box = el.getBoundingClientRect()
          const items = Array.from(el.querySelectorAll('[data-piece],.annotation,a,button'))
          return items.every((node) => {
            const b = node.getBoundingClientRect()
            return b.width === 0 || (b.left >= box.left - 1 && b.right <= box.right + 1)
          })
        })
        expect(valid, mode + ' at ' + width).toBe(true)
      }
    }
    await expect(content.locator('.destinations a')).toHaveAttribute('href', origin)
  })
}

test('Day job opens the role and keeps the selected view when switching languages', async ({ page }) => {
  await page.goto('/contact')
  await page.getByRole('button', { name: /Day job/ }).press('Enter')
  await expect(page.locator('[data-view="role"]')).toBeFocused()
  await expect(page).toHaveURL('/contact#role')
  await page.locator('.language').click()
  await expect(page).toHaveURL('/fr/contact#role')
  await page.reload()
  await expect(page.locator('.lettering .reader').first()).toHaveText('Développeur')
  await page.locator('.destinations a').click()
  await expect(page).toHaveURL('/fr' + workPath)
  await page.goBack()
  await expect(page.locator('.identity')).toHaveAttribute('data-mode', 'role')
  await page.locator('[data-view="role"]').press('Escape')
  await expect(page).toHaveURL('/fr/contact')
  await expect(page.locator('[data-view="email"]')).toBeFocused()
})

test('manual copy fallback is selectable and dismissible by keyboard', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.goto('/contact#socials')
  await page.getByRole('button', { name: 'Copy handle' }).click()
  const input = page.getByRole('textbox')
  await expect(input).toBeFocused()
  await expect(input).toHaveValue(contact.handle)
  expect(await input.evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd])).toEqual([
    0,
    contact.handle.length,
  ])
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Copy handle' })).toBeFocused()
})

test('the @ travels to the front and an interrupted transition settles cleanly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/contact')
  const at = page.locator('[data-piece="at"]')
  await page.locator('[data-view="socials"]').click()
  await page.waitForFunction(() => document.querySelector('[data-piece="at"]')?.getAnimations().length)
  await page.locator('[data-view="role"]').click()
  await expect(page.locator('[data-piece="ending"]')).toHaveText('eloper')
  await page.locator('[data-view="email"]').click()
  await page.waitForFunction(
    () => document.querySelector('.lettering.email')?.getAnimations({ subtree: true }).length === 0,
  )
  const first = await page.locator('[data-piece="first"]').boundingBox()
  expect((await at.boundingBox())!.x).toBeGreaterThan(first!.x)
  await expect(page.locator('.mail')).toHaveAttribute('href', 'mailto:' + contact.email)
})

test('contact links work without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  await page.goto('/contact')
  await expect(page.locator('.mail')).toHaveAttribute('href', 'mailto:' + contact.email)
  await expect(page.locator('.domain')).toBeVisible()
  await expect(page.locator('.social-links a')).toHaveCount(3)
  await expect(page.locator('.contact-controls')).toHaveCount(0)
  await page.close()
})

test('each contact view remains accessible with motion reduced', async ({ page }) => {
  await page.goto('/fr/contact')
  for (const mode of ['name', 'role', 'socials', 'website']) {
    await page.locator('[data-view="' + mode + '"]').click()
    await expect(page.locator('.identity')).toHaveAttribute('data-mode', mode)
    expect(
      await page.locator('.lettering').evaluate((el) => el.getAnimations({ subtree: true }).length),
    ).toBe(0)
    const result = await new AxeBuilder({ page })
      .include('.contact-page')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(result.violations.map((v) => v.id)).toEqual([])
  }
})
