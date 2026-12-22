import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (p: string) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8')
const inlineScripts = [...read('index.html').matchAll(/<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
const cspOf = (text: string) => text.match(/Content-Security-Policy: (.+)/)![1].trim()
const vercelCsp = () => JSON.parse(read('vercel.json')).headers.flatMap((h: any) => h.headers).find((h: any) => h.key === 'Content-Security-Policy').value as string

describe('security headers', () => {
  it('CSP allows exactly the inline theme script (hash matches index.html)', () => {
    expect(inlineScripts).toHaveLength(1)
    const hash = `'sha256-${createHash('sha256').update(inlineScripts[0]).digest('base64')}'`
    expect(cspOf(read('public/_headers'))).toContain(hash)
    expect(vercelCsp()).toContain(hash)
  })
  it('Netlify/Cloudflare and Vercel configs carry the same CSP', () => {
    expect(cspOf(read('public/_headers'))).toBe(vercelCsp())
  })
  it('CSP is restrictive', () => {
    const csp = vercelCsp()
    for (const d of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'", "form-action 'none'"]) expect(csp).toContain(d)
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/)
  })
  it('sets the baseline hardening headers', () => {
    const h = read('public/_headers')
    for (const k of ['X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'Referrer-Policy:', 'Permissions-Policy:', 'Strict-Transport-Security:']) expect(h).toContain(k)
  })
})

describe('deployment readiness', () => {
  it('ships robots.txt, a 404 page and the resume PDF', () => {
    for (const f of ['public/robots.txt', 'public/404.html', 'public/Harold_Ramirez_Tacastacas_Resume.pdf']) expect(existsSync(new URL(`../../${f}`, import.meta.url)), f).toBe(true)
  })
  it('.gitignore keeps secrets and build output out of git', () => {
    const g = read('.gitignore')
    for (const k of ['node_modules/', 'dist/', '.env']) expect(g).toContain(k)
  })
  it('index.html has no localhost or dev-only references', () => {
    expect(read('index.html')).not.toMatch(/localhost|127\.0\.0\.1/)
  })
})
