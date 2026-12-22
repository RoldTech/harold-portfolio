import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { resourceGroups, resourcesIntro } from '../data/resources'
import Shell from './Shell'

export default function ResourcesPage() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [spy, setSpy] = useState('')
  const query = q.trim().toLowerCase()

  const groups = useMemo(
    () =>
      resourceGroups
        .filter((g) => cat === 'all' || g.id === cat)
        .map((g) => ({
          ...g,
          items: g.items.filter((i) => !query || `${i.name} ${i.desc} ${g.title}`.toLowerCase().includes(query)),
        }))
        .filter((g) => g.items.length > 0),
    [query, cat],
  )
  const total = groups.reduce((n, g) => n + g.items.length, 0)

  // active-category highlighting: the last visible category whose heading has passed the reading line
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      let current = groups[0]?.id ?? ''
      for (const g of groups) {
        const el = document.getElementById(`cat-${g.id}`)
        if (el && el.getBoundingClientRect().top <= line) current = g.id
      }
      if (groups.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = groups[groups.length - 1].id
      setSpy(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [groups])

  const jump = (id: string) => document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const clear = () => {
    setQ('')
    setCat('all')
  }

  const extra = (
    <nav aria-label="Categories on this page">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-dim">On this page</p>
      <ul className="space-y-0.5">
        {groups.map((g) => (
          <li key={g.id}>
            <button
              type="button"
              onClick={() => jump(g.id)}
              aria-current={spy === g.id ? 'true' : undefined}
              className={`flex w-full items-baseline gap-2 py-1 text-left font-mono text-xs transition-colors hover:text-ink ${spy === g.id ? 'text-ink' : 'text-dim'}`}
            >
              <span aria-hidden="true" className="w-5 shrink-0 tabular-nums">
                {g.no}
              </span>
              <span className={spy === g.id ? 'border-b border-ink' : 'border-b border-transparent'}>{g.short}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )

  return (
    <Shell route="resources" sidebarExtra={extra}>
      <div className="pb-14 pt-24 lg:pt-14">
        <div className="max-w-3xl">
          <h1 className="font-mono text-3xl font-bold tracking-tight text-ink sm:text-4xl">Cybersecurity Resources</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-steel sm:text-lg">{resourcesIntro}</p>

          {/* search + filter */}
          <div className="mt-10 space-y-4">
            <div className="relative max-w-md">
              <label htmlFor="res-search" className="sr-only">
                Search resources
              </label>
              <Search size={15} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-dim" />
              <input
                id="res-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search tools, platforms, docs…"
                autoComplete="off"
                spellCheck={false}
                className="w-full border border-line bg-charcoal py-2.5 pl-9 pr-9 font-mono text-sm text-ink placeholder:text-dim focus:border-steel focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {q && (
                <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-dim hover:text-ink">
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {[{ id: 'all', short: 'All' }, ...resourceGroups].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={cat === g.id}
                  onClick={() => setCat(g.id)}
                  className={`border px-2.5 py-1 font-mono text-xs uppercase tracking-wider transition-colors ${
                    cat === g.id ? 'border-ink bg-ink text-void' : 'border-line text-steel hover:border-steel hover:text-ink'
                  }`}
                >
                  {g.short}
                </button>
              ))}
            </div>

            <p role="status" aria-live="polite" className="font-mono text-xs text-dim">
              {total} {total === 1 ? 'resource' : 'resources'}
              {query ? ` matching “${q.trim()}”` : ''}
            </p>
          </div>

          {/* resource sections */}
          {groups.map((g) => (
            <section key={g.id} id={`cat-${g.id}`} aria-labelledby={`h-${g.id}`} className="mt-14">
              <h2 id={`h-${g.id}`} className="font-mono text-xs uppercase tracking-[0.18em] text-dim">
                <span className="mr-3 tabular-nums">{g.no}</span>
                {g.title}
              </h2>
              <ul className="mt-6 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                {g.items.map((r) => (
                  <li key={r.name} className="min-w-0">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline-offset-4">
                      <span className="flex items-center gap-1.5">
                        <span className="font-semibold text-ink transition-colors group-hover:text-dim group-focus-visible:text-dim">{r.name}</span>
                        <ArrowUpRight size={12} aria-hidden="true" className="shrink-0 text-dim transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-dim">{r.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {groups.length === 0 && (
            <div className="mt-14 border border-dashed border-line p-8 text-center font-mono text-sm text-steel">
              <p>No resources match your search.</p>
              <button type="button" onClick={clear} className="mt-3 text-ink underline underline-offset-4 hover:text-steel">
                Clear search and filters
              </button>
            </div>
          )}

          <p className="mt-20 border-t border-line pt-6 font-mono text-xs text-dim">
            Links open the official sites in a new tab. Third-party tools and sites are owned by their respective publishers.
          </p>
        </div>
      </div>
    </Shell>
  )
}
