import { useEffect, useRef } from 'react'

/**
 * Fixed, full-page canvas rendered behind all content.
 * Layers (all grayscale, low alpha so text stays readable):
 *  1. static pixel-noise blocks
 *  2. matrix-style falling streams of binary / terminal symbols
 *  3. slow geometric pixel formations (box-drawing frames, block gradients)
 *  4. occasional horizontal "glitch" slice
 * Runs ~20fps, pauses when the tab is hidden, draws one still frame for reduced-motion users.
 */

const GLYPHS = '01010101<>/\\|{}[]()=+-*#$%&;:.?!~^'.split('')
const BLOCKS = ['░', '▒', '▓']
const CELL = 16

type Stream = { y: number; speed: number; len: number; chars: string[] }
type Formation = { x: number; y: number; w: number; h: number; born: number; life: number; kind: number }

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
    let noise: { x: number; y: number; a: number }[] = []
    let forms: Formation[] = []
    let raf = 0
    let last = 0
    let glitch = 0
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
      const count = Math.floor((cols * rows) / 14)
      noise = Array.from({ length: count }, () => ({ x: rnd(cols), y: rnd(rows), a: 0.015 + Math.random() * 0.04 }))
      forms = []
    }

    const newStream = (initial = false): Stream => ({
      y: initial ? -rnd(rows) : -rnd(14),
      speed: 0.25 + Math.random() * 0.55,
      len: 6 + rnd(16),
      chars: Array.from({ length: 40 }, () => pick(GLYPHS)),
    })

    const spawnForm = (t: number) => {
      const kind = rnd(3)
      const w = 6 + rnd(10)
      const h = 3 + rnd(5)
      forms.push({ x: rnd(Math.max(1, cols - w)), y: rnd(Math.max(1, rows - h)), w, h, born: t, life: 5000 + rnd(5000), kind })
    }

    const drawForm = (f: Formation, t: number) => {
      const age = (t - f.born) / f.life
      const fade = Math.sin(Math.min(1, Math.max(0, age)) * Math.PI) // in then out
      ctx.fillStyle = `rgba(${pal.glyph},${0.1 * fade * pal.mult})`
      for (let j = 0; j < f.h; j++) {
        for (let i = 0; i < f.w; i++) {
          const px = (f.x + i) * CELL
          const py = (f.y + j) * CELL
          let ch = ''
          if (f.kind === 0) {
            // box-drawing frame
            const top = j === 0
            const bot = j === f.h - 1
            const left = i === 0
            const right = i === f.w - 1
            if (top && left) ch = '┌'
            else if (top && right) ch = '┐'
            else if (bot && left) ch = '└'
            else if (bot && right) ch = '┘'
            else if (top || bot) ch = '─'
            else if (left || right) ch = '│'
          } else if (f.kind === 1) {
            // block gradient left→right
            ch = BLOCKS[Math.min(2, Math.floor((i / f.w) * 3))]
          } else {
            // checker of pixel blocks
            ch = (i + j) % 2 === 0 ? '█' : ''
          }
          if (ch) ctx.fillText(ch, px, py)
        }
      }
    }

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      if (t - last < 48) return // ~20fps
      last = t
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)
      ctx.font = `${CELL - 2}px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`
      ctx.textBaseline = 'top'

      // 1. pixel noise
      for (const n of noise) {
        if (Math.random() < 0.002) {
          n.x = rnd(cols)
          n.y = rnd(rows)
        }
        ctx.fillStyle = `rgba(${pal.noise},${n.a * pal.mult})`
        ctx.fillRect(n.x * CELL + 4, n.y * CELL + 4, 4, 4)
      }

      // 2. streams
      for (let c = 0; c < cols; c++) {
        let s = streams[c]
        if (!s) {
          if (Math.random() < 0.004) streams[c] = newStream()
          continue
        }
        s.y += s.speed
        if (Math.random() < 0.08) s.chars[rnd(s.chars.length)] = pick(GLYPHS)
        const head = Math.floor(s.y)
        for (let k = 0; k < s.len; k++) {
          const row = head - k
          if (row < 0 || row >= rows) continue
          const a = k === 0 ? 0.2 : 0.14 * (1 - k / s.len)
          ctx.fillStyle = `rgba(${pal.glyph},${a * pal.mult})`
          ctx.fillText(s.chars[(row + c) % s.chars.length], c * CELL, row * CELL)
        }
        if (head - s.len > rows) streams[c] = Math.random() < 0.5 ? newStream() : null
      }

      // 3. formations
      forms = forms.filter((f) => t - f.born < f.life)
      if (forms.length < 4 && Math.random() < 0.02) spawnForm(t)
      for (const f of forms) drawForm(f, t)

      // 4. glitch slice
      if (glitch <= 0 && Math.random() < 0.004) glitch = 3
      if (glitch > 0) {
        glitch--
        const sy = rnd(h - 40)
        const sh = 6 + rnd(24)
        try {
          const img = ctx.getImageData(0, sy * dpr, canvas.width, sh * dpr)
          ctx.putImageData(img, (rnd(24) - 12) * dpr, sy * dpr)
        } catch {
          /* ignore */
        }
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
