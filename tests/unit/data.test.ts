import { describe, expect, it } from 'vitest'
import { resourceGroups } from '../../src/data/resources'
import { certifications, experience, labWriteups, links, projects } from '../../src/data/content'
import { parseRoute } from '../../src/useRoute'

describe('resources data', () => {
  it('has the 8 requested categories in order', () => {
    expect(resourceGroups.map((g) => g.no)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08'])
    expect(new Set(resourceGroups.map((g) => g.id)).size).toBe(8)
  })
  it('every resource has a name, description and an https URL', () => {
    for (const g of resourceGroups)
      for (const r of g.items) {
        expect(r.name.trim(), g.id).not.toBe('')
        expect(r.desc.trim(), r.name).not.toBe('')
        expect(() => new URL(r.url), r.name).not.toThrow()
        expect(new URL(r.url).protocol, r.name).toBe('https:')
      }
  })
  it('has no duplicate resource inside one category', () => {
    for (const g of resourceGroups) expect(new Set(g.items.map((r) => r.name)).size, g.id).toBe(g.items.length)
  })
  it('has no credentials or tokens in any URL', () => {
    for (const g of resourceGroups) for (const r of g.items) expect(r.url, r.name).not.toMatch(/(token|apikey|api_key|password|secret)=|@[^/]*\//i)
  })
})

describe('portfolio content data', () => {
  const urls = [links.github, links.linkedin, ...labWriteups.map((w) => w.sourceUrl), ...certifications.map((c) => c.verifyUrl).filter(Boolean)] as string[]
  it('external URLs are https', () => {
    for (const u of urls) expect(new URL(u).protocol, u).toBe('https:')
  })
  it('contains no credential-looking strings', () => {
    const blob = JSON.stringify({ links, certifications, experience, projects, labWriteups })
    expect(blob).not.toMatch(/passw(or)?d\s*[:=]|DEMO_VIEWER|secret|api[_-]?key/i)
  })
})

describe('hash router', () => {
  it.each([
    ['', 'home'],
    ['#', 'home'],
    ['#about', 'home'],
    ['#top', 'home'],
    ['#/resources', 'resources'],
    ['#/resources/', 'resources'],
    ['#/resources?q=osint', 'resources'],
    ['#/nope', 'notfound'],
    ['#/resources/extra', 'notfound'],
    ['#/', 'notfound'],
  ])('%s -> %s', (hash, route) => expect(parseRoute(hash)).toBe(route))
})
