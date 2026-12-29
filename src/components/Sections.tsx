import { useState } from 'react'
import { Briefcase, Check, ChevronRight, Copy, ExternalLink, Mail, Terminal as TerminalIcon } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { certifications, experience, labWriteups, links, profile, projects, skillGroups, type Cert, type Project } from '../data/content'
import { LinkButton, Reveal, Section } from './ui'
import Terminal from './Terminal'
import cc from '../assets/certs/cc.webp'
import cnsp from '../assets/certs/cnsp.webp'
import google from '../assets/certs/google.webp'
import secplus from '../assets/certs/secplus.webp'

/* ───────────── ABOUT ───────────── */
export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid items-start gap-10 xl:grid-cols-[1.25fr_1fr] xl:gap-10">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-steel">
            {profile.summary.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-2">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-dim">My focus</p>
              <ul className="flex flex-wrap gap-2">
                {profile.focus.map((f) => (
                  <li key={f} className="chip">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="space-y-6">
            <Terminal compact />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* ───────────── CERTIFICATIONS ───────────── */
const badges: Record<string, string> = {
  'CompTIA Security+': secplus,
  'Certified in Cybersecurity (CC)': cc,
  'Google Cybersecurity Professional Certificate': google,
  'Certified Network Security Practitioner (CNSP)': cnsp,
}

function CopyId({ id }: { id: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(id)
      setDone(true)
      window.setTimeout(() => setDone(false), 1600)
    } catch {
      /* clipboard unavailable: the ID is still selectable text */
    }
  }
  return (
    <div className="flex items-center justify-between gap-3 border border-line bg-charcoal px-3 py-2.5 font-mono text-[13px] sm:text-sm">
      <span className="min-w-0 truncate">
        <span className="text-dim">ID </span>
        <span className="select-all text-ink">{id}</span>
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={done ? 'Credential ID copied' : 'Copy credential ID'}
        className="inline-flex shrink-0 items-center gap-1.5 text-steel transition-colors hover:text-ink"
      >
        {done ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        <span className="text-xs">{done ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}

function CertCard({ c }: { c: Cert }) {
  return (
    <article className="cert group panel flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-steel">
      <div className="cert-stage relative flex h-52 items-center justify-center border-b border-line p-6">
        <span aria-hidden="true" className="cert-tick left-3 top-3 border-l border-t" />
        <span aria-hidden="true" className="cert-tick right-3 top-3 border-r border-t" />
        <span aria-hidden="true" className="cert-tick bottom-3 left-3 border-b border-l" />
        <span aria-hidden="true" className="cert-tick bottom-3 right-3 border-b border-r" />
        <img
          src={badges[c.name]}
          alt={`${c.name} badge`}
          loading="lazy"
          draggable={false}
          className="cert-badge relative h-full w-full select-none object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-dim">{c.issuer}</p>
        <h3 className="mt-2 font-mono text-base font-bold leading-snug text-ink">{c.name}</h3>
        <div className="mt-auto pt-5">
          {c.verifyUrl ? (
            <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn w-full text-[13px] hover:border-steel hover:bg-graphite">
              Verify credential <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : c.credentialId ? (
            <CopyId id={c.credentialId} />
          ) : null}
        </div>
      </div>
    </article>
  )
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid gap-5 sm:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 70} className="h-full">
            <CertCard c={c} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ───────────── SKILLS ───────────── */
export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <Reveal>
        <p className="mb-10 max-w-2xl text-steel">Skills and areas of practical experience, from SOC and NOC work, coursework, projects and lab practice.</p>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {[...skillGroups].sort((a, b) => Number(a.items.length > 12) - Number(b.items.length > 12)).map((g, i) => (
          <Reveal key={g.title} delay={i * 70} className={`h-full ${g.items.length > 12 ? 'md:col-span-2' : ''}`}>
            <div className="panel h-full">
              <div className="border-b border-line bg-charcoal px-5 py-3 font-mono text-sm font-bold text-ink">{g.title}</div>
              <ul className="flex flex-wrap gap-2 p-5">
                {g.items.map((s) => (
                  <li key={s} className="chip transition-colors hover:border-silver hover:text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ───────────── EXPERIENCE ───────────── */
export function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-10">
        {experience.map((e, i) => (
          <li key={e.role} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-[1.9rem] h-3 w-3 border sm:-left-[47px] ${e.current ? 'border-ink bg-ink' : 'border-steel bg-canvas'}`}
            />
            <Reveal delay={i * 80}>
              <article className="panel p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="flex items-center gap-2.5 font-mono text-base font-bold text-ink sm:text-lg">
                      <Briefcase size={18} className="shrink-0 text-dim" aria-hidden="true" />
                      {e.role}
                    </h3>
                    <p className="mt-1.5 text-sm text-steel sm:text-base">{e.org}</p>
                  </div>
                  <p className="border border-line bg-charcoal px-2.5 py-1 font-mono text-xs text-silver">
                    {e.period}
                  </p>
                </div>
                {e.points.length > 0 && (
                <ul className="mt-6 grid gap-x-10 gap-y-2.5 border-t border-line/70 pt-5 text-sm text-steel md:grid-cols-2">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <ChevronRight size={14} className="mt-1 shrink-0 text-dim" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* ───────────── PROJECTS ───────────── */
function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false)
  const panelId = `proj-${p.id}`
  return (
    <article className="panel group flex h-full flex-col transition-colors hover:border-steel">
      <div className="border-b border-line bg-charcoal px-5 py-3 font-mono text-xs text-steel">{p.status}</div>

      <div className="flex h-52 items-center justify-center overflow-hidden border-b border-line bg-void/80 p-4">
        <pre aria-hidden="true" className="font-mono text-xs leading-[1.35] text-dim transition-colors group-hover:text-steel">
          {p.art}
        </pre>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-mono text-lg font-bold text-ink">{p.name}</h3>
        <p className="mt-1.5 font-mono text-xs uppercase leading-snug tracking-wider text-silver">{p.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-steel">{p.description}</p>

        {p.note && (
          <p className="mt-4 border-l-2 border-steel pl-3 text-xs italic text-dim">{p.note}</p>
        )}

        <button
          type="button"
          className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-xs text-silver hover:text-ink"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          <TerminalIcon size={14} aria-hidden="true" />
          {open ? '[-] hide' : '[+] show'} {p.featuresTitle.toLowerCase()} ({p.features.length})
        </button>

        <div id={panelId} hidden={!open} className="mt-3">
          <ul className="grid gap-2 text-sm text-steel">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-dim" aria-hidden="true">
                  ▸
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {p.sourceUrl && (
          <div className="mt-5">
            <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn">
              <Github size={16} aria-hidden="true" /> Source on GitHub
            </a>
          </div>
        )}

        <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function Projects() {
  // The Home Lab project has its own section below, so the grid shows the first three.
  const featured = projects
  return (
    <Section id="projects" title="Featured Projects">
      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.id} delay={i * 90} className={`h-full ${i === 2 ? 'md:col-span-2' : ''}`}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ───────────── HOME LAB ───────────── */
export function HomeLab() {
  return (
    <Section id="lab" title="Home Lab / Research">
      <div className="grid items-start gap-10">
        <div>
          <h3 className="font-mono text-lg font-bold text-ink">Lab write-ups</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-steel">
            Documented exercises on isolated, deliberately vulnerable virtual machines. Each one has its own repository with the
            setup notes, findings and screenshots.
          </p>
          <ul className="mt-6 grid gap-5 lg:grid-cols-3">
            {labWriteups.map((w, i) => (
              <li key={w.id}>
                <Reveal delay={i * 60} className="h-full">
                  <article className="panel flex h-full flex-col p-5 transition-colors hover:border-steel">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-dim">{String(i + 1).padStart(2, '0')} / lab</p>
                    <h4 className="mt-2 font-mono text-base font-bold leading-snug text-ink">{w.title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-steel">{w.summary}</p>
                    <ul className="mt-4 space-y-1.5 text-sm text-steel">
                      {w.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span aria-hidden="true" className="font-mono text-dim">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
                      {w.tech.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5">
                      <a href={w.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn">
                        <Github size={16} aria-hidden="true" /> View write-up
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

/* ───────────── CONTACT ───────────── */
export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <div className="panel p-8 sm:p-10">
          <h3 className="font-mono text-xl font-bold text-ink sm:text-2xl">Let&apos;s talk security.</h3>
          <p className="mt-4 max-w-xl text-steel">
            Open to conversations with recruiters, SOC managers, technical hiring managers and potential collaborators.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={links.email ? `mailto:${links.email}` : ''} label="Email" icon={<Mail size={16} aria-hidden="true" />} primary />
            <LinkButton href={links.linkedin} label="LinkedIn" icon={<Linkedin size={16} aria-hidden="true" />} />
            <LinkButton href={links.github} label="GitHub" icon={<Github size={16} aria-hidden="true" />} />
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
