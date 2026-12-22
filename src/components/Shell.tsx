import { useEffect, useState, type ReactNode } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { aboutFacts, links, profile } from '../data/content'
import { resourcesNav, siteNav } from '../data/nav'
import AsciiBackground from './AsciiBackground'
import ThemeSwitcher from './ThemeSwitcher'
import type { Route } from '../useRoute'

/** The section whose top has passed the reading line (home page only). */
function useSectionSpy(enabled: boolean) {
  const [active, setActive] = useState('top')
  useEffect(() => {
    if (!enabled) return
    const els = siteNav.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      let current = 'top'
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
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
  }, [enabled])
  return active
}

function NavLink({ href, n, label, current, onNavigate }: { href: string; n: string; label: string; current: boolean; onNavigate?: () => void }) {
  return (
    <a
      href={href}
      onClick={onNavigate}
      aria-current={current ? (href.startsWith('#/') ? 'page' : 'location') : undefined}
      className={`group flex items-baseline gap-2.5 py-1.5 font-mono text-[13px] transition-colors ${current ? 'font-bold text-ink' : 'text-steel hover:text-ink'}`}
    >
      <span aria-hidden="true" className={`w-3 shrink-0 text-xs ${current ? 'text-ink' : 'text-transparent'}`}>
        →
      </span>
      <span aria-hidden="true" className={`w-5 shrink-0 text-xs tabular-nums ${current ? 'text-steel' : 'text-dim'}`}>
        {n}
      </span>
      {label}
    </a>
  )
}

function NavList({ route, active, onNavigate }: { route: Route; active: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Primary">
      <ul>
        {siteNav.map((s) => (
          <li key={s.id}>
            <NavLink href={`#${s.id}`} n={s.n} label={s.label} current={route === 'home' && active === s.id} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
      <div className="my-3 h-px bg-line" aria-hidden="true" />
      <NavLink href={resourcesNav.href} n={resourcesNav.n} label={resourcesNav.label} current={route === 'resources'} onNavigate={onNavigate} />
    </nav>
  )
}

/** Live Philippine time: a small personal touch for the sidebar. */
function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(id)
  }, [])
  const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: false }).format(now)
  return (
    <p className="font-mono text-xs text-dim">
      <span aria-hidden="true" className="mr-1.5 inline-block h-1.5 w-1.5 bg-steel" />
      PHT {t} <span>· UTC+8</span>
    </p>
  )
}

const Brand = ({ className = '' }: { className?: string }) => (
  <a href="#top" className={`font-mono font-bold tracking-tight text-ink ${className}`}>
    <span className="text-dim">~/</span>
    {profile.name.toLowerCase()}
    <span className="animate-blink text-steel">_</span>
  </a>
)

export default function Shell({ route, sidebarExtra, children }: { route: Route; sidebarExtra?: ReactNode; children: ReactNode }) {
  const [menu, setMenu] = useState(false)
  const active = useSectionSpy(route === 'home')

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  return (
    <div className="relative min-h-screen bg-void text-ink">
      <AsciiBackground />
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault() // a "#main" hash would change the route, so just move focus
          document.getElementById('main')?.focus()
        }}
        className="sr-only z-50 bg-ink px-3 py-2 font-mono text-sm text-void focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>

      {/* mobile / tablet top bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur lg:hidden">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Brand className="text-sm" />
          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <button
              className="border border-line bg-charcoal p-2 text-ink"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              aria-controls="site-menu"
              onClick={() => setMenu((m) => !m)}
            >
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menu && (
          <div id="site-menu" className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t border-line bg-canvas px-5 pb-4 pt-3 sm:px-8">
            <NavList route={route} active={active} onNavigate={() => setMenu(false)} />
          </div>
        )}
      </header>

      <div className="relative z-10 mx-auto grid max-w-6xl px-5 sm:px-8 lg:grid-cols-[244px_minmax(0,1fr)] lg:gap-14">
        {/* desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen flex-col overflow-y-auto py-10 pr-1 lg:flex" aria-label="Sidebar">
          <Brand className="text-lg" />
          <p className="mt-2 font-mono text-xs leading-snug text-dim">
            {aboutFacts.find((f) => f.k === 'role')?.v}
            <br />
            {aboutFacts.find((f) => f.k === 'company')?.v}
          </p>

          <div className="mt-8">
            <NavList route={route} active={active} />
          </div>

          {sidebarExtra && <div className="mt-6 border-t border-line pt-6">{sidebarExtra}</div>}

          <div className="mt-auto space-y-4 pt-8">
            <div className="w-fit">
              <ThemeSwitcher />
            </div>
            <div className="flex items-center gap-4 text-steel">
              <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-ink">
                <Github size={16} aria-hidden="true" />
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-ink">
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a href={`mailto:${links.email}`} aria-label="Email" className="transition-colors hover:text-ink">
                <Mail size={16} aria-hidden="true" />
              </a>
            </div>
            <a href={`mailto:${links.email}`} className="block font-mono text-xs text-steel transition-colors hover:text-ink">
              {links.email}
            </a>
            <Clock />
          </div>
        </aside>

        <div className="min-w-0">
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <footer className="border-t border-line py-8 font-mono text-xs text-dim">
            <p>
              © {new Date().getFullYear()} {profile.name} · {profile.identity}
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
