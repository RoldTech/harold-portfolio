import { FileDown, FolderGit2 } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { aboutFacts, certifications, links, profile } from '../data/content'
import { LinkButton } from './ui'
import HeadTracker from './HeadTracker'
import Terminal from './Terminal'
import { hasPortrait } from '../portrait'

const issuers = [...new Set(certifications.map((c) => c.issuer))].join(' · ')

const fact = (k: string) => aboutFacts.find((f) => f.k === k)?.v ?? ''

const strip = [
  { k: 'role', v: fact('role'), sub: fact('company') },
  { k: 'certifications', v: `${certifications.length} earned`, sub: issuers },
  { k: 'education', v: 'Computer Science', sub: 'Graduate, La Salle University – Ozamiz' },
  { k: 'focus', v: profile.focus[1] ?? '', sub: profile.focus[2] ?? '' },
]

export default function Hero() {
  return (
    <section id="top" className="relative pb-14 pt-24 lg:pb-16 lg:pt-14">
      <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-dim">{profile.name}</p>
          <h1 className="mt-5 font-mono text-[1.6rem] font-bold leading-[1.15] tracking-tight text-ink sm:text-4xl xl:text-[2rem]">
            {profile.headline.map((l, i) => (
              <span key={l} className={`block ${i === 1 ? 'text-silver' : i === 2 ? 'text-steel' : ''}`}>
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl font-mono text-sm text-silver sm:text-base">{profile.subtitle}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-steel">{profile.intro}</p>

          <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
            <a className="btn" href="#projects">
              <FolderGit2 size={16} aria-hidden="true" />
              View Projects
            </a>
            <LinkButton href={links.resume} label="Download Resume" icon={<FileDown size={16} aria-hidden="true" />} primary download />
            <LinkButton href={links.linkedin} label="LinkedIn" icon={<Linkedin size={16} aria-hidden="true" />} />
            <LinkButton href={links.github} label="GitHub" icon={<Github size={16} aria-hidden="true" />} />
          </div>
        </div>

        {hasPortrait ? <HeadTracker /> : <Terminal />}
      </div>

      {/* at-a-glance strip, built from the same data as the rest of the site */}
      <dl className="mt-14 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 2xl:grid-cols-4">
        {strip.map((s, i) => (
          <div key={s.k} className="flex flex-col gap-1 bg-canvas p-5">
            <dt className="font-mono text-xs uppercase tracking-[0.18em] text-dim">
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')} / </span>
              {s.k}
            </dt>
            <dd className="mt-1 font-mono text-lg font-bold leading-tight text-ink">{s.v}</dd>
            <dd className="text-sm leading-snug text-steel">{s.sub}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
