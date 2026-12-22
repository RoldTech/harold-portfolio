import { useEffect, useRef, useState, type ReactNode } from 'react'
import { sectionNumber } from '../data/nav'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${shown ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-line/70 py-14 sm:py-16">
      <Reveal>
        <header className="mb-8 sm:mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-dim">
            <span aria-hidden="true" className="mr-2 inline-block h-1.5 w-1.5 bg-steel align-middle" />
            {sectionNumber(id)} / {id === 'lab' ? 'home lab' : id}
          </p>
          <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
        </header>
      </Reveal>
      {children}
    </section>
  )
}

/** Button that renders a real link when href is set, and a clearly-disabled placeholder when it is not. */
export function LinkButton({
  href,
  label,
  icon,
  primary,
  download,
}: {
  href: string
  label: string
  icon: ReactNode
  primary?: boolean
  download?: boolean
}) {
  const cls = `btn ${primary ? 'btn-primary' : ''}`
  if (!href) {
    return (
      <a
        className={cls}
        href="#contact"
        aria-disabled="true"
        title="Link not set yet. Add it in src/data/content.ts"
        onClick={(e) => e.preventDefault()}
      >
        {icon}
        {label}
        <span className="text-xs uppercase tracking-wider opacity-70">link not set</span>
      </a>
    )
  }
  const external = /^https?:/.test(href)
  return (
    <a
      className={cls}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
    >
      {icon}
      {label}
    </a>
  )
}
