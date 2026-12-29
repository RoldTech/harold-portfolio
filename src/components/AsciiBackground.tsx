import { useEffect, useRef } from 'react'

/**
 * Fixed, full-page canvas rendered behind all content.
 * Layers (all grayscale, low alpha so text stays readable):
 *  1. matrix-style falling streams of binary / terminal symbols
 * Runs at the display's frame rate with time-based motion, pauses when the tab is hidden, draws one still frame for reduced-motion users.
 */

const GLYPHS = '01010101<>/\\|{}[]()=+-*#$%&;:.?!~^'.split('')
const CELL = 16

type Stream = { y: number; speed: number; len: number; chars: string[] }

type Palette = { glyph: string; noise: string; mult: number }
const readPalette = (): Palette => {
  const cs = getComputedStyle(document.documentElement)
  const rgb = (name: string, fb: string) => (cs.getPropertyValue(name).trim() || fb).split(/\s+/).join(',')
  return { glyph: rgb('--glyph', '210 210 210'), noise: rgb('--noise', '255 255 255'), mult: parseFloat(cs.getPropertyValue('--glyph-mult')) || 1 }
}

const rnd = (n: number) => Math.floor(Math.random() * n)
const pick = <T,>(a: T[]) => a[rnd(a.length)]

export default function AsciiBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let cols = 0
    let rows = 0
    let streams: (Stream | null)[] = []
    let raf = 0
    let last = 0
    let pal = readPalette()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / CELL)
      rows = Math.ceil(h / CELL)
      streams = Array.from({ length: cols }, () => (Math.random() < 0.38 ? newStream(true) : null))
    }

    const newStream = (initial = false): Stream => ({
      y: initial ? -rnd(rows) : -rnd(14),
      speed: 0.25 + Math.random() * 0.55,
      len: 6 + rnd(16),
      chars: Array.from({ length: 40 }, () => pick(GLYPHS)),
    })

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      const dt = last ? Math.min(64, t - last) / 48 : 1 // 1 = one old 20fps tick
      last = t
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)
      ctx.font = `${CELL - 2}px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`
      ctx.textBaseline = 'top'

      // 2. streams
      for (let c = 0; c < cols; c++) {
        let s = streams[c]
        if (!s) {
          if (Math.random() < 0.004) streams[c] = newStream()
          continue
        }
        s.y += s.speed * dt
        if (Math.random() < 0.08 * dt) s.chars[rnd(s.chars.length)] = pick(GLYPHS)
        const head = Math.floor(s.y)
        const frac = s.y - head
        for (let k = 0; k < s.len; k++) {
          const row = head - k
          if (row < 0 || row >= rows) continue
          // fractional offset = sub-cell movement; the tail fades smoothly as it slides
          const a = (k === 0 ? 0.2 : 0.14 * (1 - (k + frac) / s.len)) * (k === 0 ? 0.4 + 0.6 * frac : 1)
          ctx.fillStyle = `rgba(${pal.glyph},${Math.max(0, a) * pal.mult})`
          ctx.fillText(s.chars[(row + c) % s.chars.length], c * CELL, (row + frac) * CELL)
        }
        if (head - s.len > rows) streams[c] = Math.random() < 0.5 ? newStream() : null
      }
    }

    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) raf = requestAnimationFrame(frame)
    }

    resize()
    if (reduced) {
      // single still frame
      for (let i = 0; i < 60; i++) {
        streams.forEach((s) => s && (s.y += 1))
      }
      frame(1000)
      cancelAnimationFrame(raf)
    } else {
      raf = requestAnimationFrame(frame)
    }

    // repaint with the new palette whenever the theme attribute changes
    const mo = new MutationObserver(() => {
      pal = readPalette()
      if (reduced) {
        last = 0
        frame(performance.now() + 100)
        cancelAnimationFrame(raf)
      }
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    let rt = 0
    const onResize = () => {
      clearTimeout(rt)
      rt = window.setTimeout(resize, 150)
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      mo.disconnect()
      clearTimeout(rt)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, rgb(var(--bg-glow)) 0%, rgb(var(--c-void)) 70%)' }}
    />
  )
}
