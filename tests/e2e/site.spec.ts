import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const SECTIONS = ['about', 'certifications', 'skills', 'experience', 'projects', 'lab', 'contact']

/** Fails the test on page errors, console errors and CSP violations. */
function watch(page: Page) {
  const problems: string[] = []
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`))
  page.on('response', (r) => r.status() >= 400 && problems.push(`HTTP ${r.status()} ${r.url()}`))
  void page.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`)))
  return problems
}

test.describe('home page', () => {
  test('loads cleanly with all sections, no console errors, no CSP violations', async ({ page }) => {
    const problems = watch(page)
    await page.goto('/')
    await expect(page).toHaveTitle(/Harold/)
    await expect(page.locator('h1')).toHaveCount(1)
    for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toHaveCount(1)
    await page.waitForTimeout(800)
    expect(problems).toEqual([])
  })

  test('is served with security headers', async ({ page }) => {
    const res = await page.goto('/')
    const h = res!.headers()
    expect(h['content-security-policy']).toContain("default-src 'self'")
    expect(h['x-content-type-options']).toBe('nosniff')
    expect(h['x-frame-options']).toBe('DENY')
    expect(h['referrer-policy']).toBeTruthy()
    expect(h['permissions-policy']).toBeTruthy()
  })

  test('CSP is actually enforced: injected inline script and remote script are blocked', async ({ page }) => {
    await page.goto('/')
    await page.locator('a[href="#main"]').waitFor()
    const result = await page.evaluate(
      () =>
        new Promise<{ ran: boolean; violations: string[] }>((resolve) => {
          const violations: string[] = []
          document.addEventListener('securitypolicyviolation', (e) => violations.push(e.violatedDirective))
          ;(window as any).__injected = false
          const inline = document.createElement('script')
          inline.textContent = 'window.__injected = true'
          document.body.appendChild(inline)
          const remote = document.createElement('script')
          remote.src = 'https://example.com/x.js'
          document.body.appendChild(remote)
          setTimeout(() => resolve({ ran: (window as any).__injected, violations }), 600)
        }),
    )
    expect(result.ran).toBe(false)
    expect(result.violations.join(',')).toContain('script-src')
  })

  test('sidebar links scroll to their section and highlight it', async ({ page, isMobile }) => {
    test.skip(!!isMobile)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    for (const id of SECTIONS) {
      await page.locator(`aside nav a[href="#${id}"]`).click()
      await expect(page.locator('aside nav a[aria-current]')).toHaveAttribute('href', `#${id}`, { timeout: 4000 })
    }
  })

  test('external links are safe', async ({ page }) => {
    await page.goto('/')
    const links = await page.$$eval('a[href^="http"]', (as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })))
    expect(links.length).toBeGreaterThan(5)
    for (const l of links) {
      expect(l.href.startsWith('https://'), l.href).toBe(true)
      expect(l.target, l.href).toBe('_blank')
      expect(l.rel, l.href).toContain('noopener')
    }
  })

  test('resume download link serves a real PDF', async ({ page, request }) => {
    await page.goto('/')
    const href = await page.locator('a[download]').first().getAttribute('href')
    const res = await request.get(href!)
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('application/pdf')
    expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF')
  })

  test('theme switch changes the theme and survives a reload', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const themes = ['light', 'night']
    for (const t of themes) {
      await page.locator('aside').getByRole('button', { name: new RegExp(t, 'i') }).click()
      await expect(page.locator('html')).toHaveAttribute('data-theme', t)
      await page.reload()
      await expect(page.locator('html')).toHaveAttribute('data-theme', t)
    }
  })

  test('mobile menu opens, navigates and closes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(page.locator('#site-menu a')).toHaveCount(9)
    await page.locator('#site-menu a[href="#projects"]').click()
    await expect(page.locator('#site-menu')).toHaveCount(0)
    await expect.poll(() => page.evaluate(() => Math.round(document.getElementById('projects')!.getBoundingClientRect().top))).toBeLessThan(120)
  })

  test('keyboard: skip link is first, focus is visible on links', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.locator('a[href="#main"]').waitFor() // React renders just after the load event
    await page.keyboard.press('Tab')
    await expect(page.locator(':focus')).toHaveText('Skip to content')
    await page.keyboard.press('Enter')
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('main')
    expect(await page.evaluate(() => location.hash)).toBe('')
    await page.keyboard.press('Tab')
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle)
    expect(outline).not.toBe('none')
  })
})

test.describe('cybersecurity resources page', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/#/resources')
  })

  test('lists all 8 categories and every link opens safely in a new tab', async ({ page }) => {
    await expect(page.locator('h1')).toHaveText('Cybersecurity Resources')
    await expect(page.locator('main section')).toHaveCount(8)
    const links = await page.$$eval('main li a', (as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })))
    expect(links.length).toBeGreaterThanOrEqual(50)
    for (const l of links) {
      expect(l.href.startsWith('https://'), l.href).toBe(true)
      expect(l.target).toBe('_blank')
      expect(l.rel).toContain('noopener')
    }
  })

  test('search narrows results, shows empty state, and clears', async ({ page }) => {
    const items = page.locator('main li a')
    const total = await items.count()
    await page.fill('#res-search', 'shodan')
    await expect(items).toHaveCount(2)
    await page.fill('#res-search', 'zzzz-nothing')
    await expect(items).toHaveCount(0)
    await expect(page.getByText('No resources match your search.')).toBeVisible()
    await page.getByRole('button', { name: 'Clear search and filters' }).click()
    await expect(items).toHaveCount(total)
  })

  test('category filter works alone and combined with search', async ({ page }) => {
    const chip = page.getByRole('group', { name: 'Filter by category' }).getByRole('button', { name: 'Email', exact: true })
    await chip.click()
    await expect(page.locator('main section')).toHaveCount(1)
    await expect(page.locator('main li a')).toHaveCount(7)
    await page.fill('#res-search', 'spf')
    // "SPF Record Checker" by name, plus "DKIM Validator" whose description mentions SPF
    await expect(page.locator('main li a')).toHaveCount(2)
    await expect(page.locator('main li a', { hasText: 'SPF Record Checker' })).toHaveCount(1)
    await expect(chip).toHaveAttribute('aria-pressed', 'true')
  })

  test('sidebar highlights Resources and the active category follows jumps', async ({ page }) => {
    await expect(page.locator('aside nav[aria-label="Primary"] a[aria-current="page"]')).toContainText('Cybersecurity Resources')
    await page.locator('aside nav[aria-label="Categories on this page"] button', { hasText: 'Pentest' }).click()
    await expect(page.locator('aside nav[aria-label="Categories on this page"] button[aria-current="true"]')).toContainText('Pentest', { timeout: 4000 })
  })

  test('refresh and direct URL keep the page; sidebar goes back to home sections', async ({ page }) => {
    await page.reload()
    await expect(page.locator('h1')).toHaveText('Cybersecurity Resources')
    await page.locator('aside a[href="#about"]').click()
    await expect(page.locator('h1')).not.toHaveText('Cybersecurity Resources')
    await expect.poll(() => page.evaluate(() => Math.round(document.getElementById('about')!.getBoundingClientRect().top))).toBeLessThan(120)
  })
})

test.describe('404 handling', () => {
  test('unknown hash route shows the in-app 404 with a way home', async ({ page }) => {
    await page.goto('/#/does-not-exist')
    await expect(page.locator('h1')).toHaveText('Page not found')
    await expect(page).toHaveTitle(/not found/i)
    await page.getByRole('link', { name: 'Back to home' }).click()
    await expect(page.locator('h1')).not.toHaveText('Page not found')
  })

  test('unknown path returns HTTP 404 with the static 404 page', async ({ page }) => {
    const res = await page.goto('/no-such-page')
    expect(res!.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('Page not found')
    expect(res!.headers()['content-security-policy']).toContain("default-src 'self'")
  })

  test('robots.txt is plain text', async ({ request }) => {
    const res = await request.get('/robots.txt')
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('text/plain')
    expect(await res.text()).toMatch(/User-agent: \*/)
  })
})

test.describe('responsive: no horizontal overflow, no clipped content', () => {
  const widths = [1920, 1440, 1366, 1024, 768, 390, 375]
  for (const w of widths)
    for (const route of ['/', '/#/resources', '/#/missing'])
      test(`${w}px ${route}`, async ({ page }) => {
        await page.setViewportSize({ width: w, height: 900 })
        await page.goto(route)
        await page.waitForTimeout(300)
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(overflow).toBe(0)
      })
})

test.describe('accessibility (axe, WCAG 2.x A/AA + best practices)', () => {
  for (const theme of ['dark', 'night', 'light'])
    for (const route of ['/', '/#/resources', '/#/missing'])
      test(`${theme} ${route}`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
        await page.setViewportSize({ width: 1440, height: 900 })
        await page.goto(route)
        await page.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important;transition:none!important}' })
        await page.waitForTimeout(300)
        const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
        expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([])
      })
})
