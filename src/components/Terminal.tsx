import { useEffect, useRef, useState } from 'react'

type Line = { kind: 'cmd' | 'out' | 'bin'; text: string }

const SCRIPT: Line[] = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'harold — SOC analyst' },
  { kind: 'cmd', text: 'cat focus.txt' },
  { kind: 'out', text: 'SOC · threat detection · incident response' },
  { kind: 'out', text: 'vulnerability management · continuous learning' },
  { kind: 'cmd', text: 'cert --latest' },
  { kind: 'out', text: 'CompTIA Security+' },
  { kind: 'cmd', text: 'nmap -sV lab-target.local' },
  { kind: 'out', text: 'host discovery · port & service scan (-sV)' },
  { kind: 'cmd', text: 'status --stack' },
  { kind: 'out', text: 'Sentinel · Defender · Intune · Entra · MITRE ATT&CK · Nmap' },
]

function useTyping(reduced: boolean, started: boolean) {
  const [done, setDone] = useState<Line[]>([])
  const [typing, setTyping] = useState('')
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (reduced) {
      setDone(SCRIPT)
      setFinished(true)
      return
    }
    if (!started) return
    let cancelled = false
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
    ;(async () => {
      await sleep(500)
      for (const line of SCRIPT) {
        if (cancelled) return
        if (line.kind === 'cmd') {
          for (let i = 1; i <= line.text.length; i++) {
            if (cancelled) return
            setTyping(line.text.slice(0, i))
            await sleep(32 + Math.random() * 40)
          }
          await sleep(220)
          setTyping('')
        } else {
          await sleep(120)
        }
        setDone((d) => [...d, line])
      }
      setFinished(true)
    })()
    return () => {
      cancelled = true
    }
  }, [reduced, started])

  return { done, typing, finished }
}

export default function Terminal({ compact = false }: { compact?: boolean }) {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const ref = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  // start typing only once the terminal is actually on screen
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStarted(true)
      return
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setStarted(true), io.disconnect()), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const { done, typing, finished } = useTyping(reduced, started)

  return (
    <div ref={ref} className={`panel pixel-corner w-full font-mono ${compact ? 'text-xs leading-snug sm:text-xs' : 'text-[12.5px] leading-relaxed sm:text-sm'}`} role="img" aria-label="Decorative terminal window showing sample commands about Harold's focus areas and certification">
      <div className="flex items-center justify-between border-b border-line bg-charcoal px-3 py-2 text-xs text-dim">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="block h-2.5 w-2.5 bg-line" />
          <i className="block h-2.5 w-2.5 bg-line" />
          <i className="block h-2.5 w-2.5 bg-line" />
        </span>
        <span>harold@soc-lab:~</span>
        <span aria-hidden="true">▢</span>
      </div>
      <div className={`text-steel ${compact ? 'flex h-[10.5rem] flex-col justify-end space-y-0.5 overflow-hidden p-3' : 'min-h-[19rem] space-y-1 p-4 sm:min-h-[20rem]'}`} aria-hidden="true">
        {done.map((l, i) =>
          l.kind === 'cmd' ? (
            <p key={i} className="text-ink">
              <span className="text-dim">$ </span>
              {l.text}
            </p>
          ) : l.kind === 'bin' ? (
            <p key={i} className="break-all text-dim">
              {l.text}
            </p>
          ) : (
            <p key={i} className="pl-3">
              {l.text}
            </p>
          ),
        )}
        {!finished && (
          <p className="text-ink">
            <span className="text-dim">$ </span>
            {typing}
            <span className="animate-blink">█</span>
          </p>
        )}
        {finished && (
          <p className="text-ink">
            <span className="text-dim">$ </span>
            <span className="animate-blink">█</span>
          </p>
        )}
      </div>
    </div>
  )
}

