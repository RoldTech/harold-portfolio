import { useEffect, useRef, useState } from 'react'
import { DIRECTIONS, resolve, variants, type Direction, type VariantName } from '../portrait'
import { profile } from '../data/content'

/**
 * Head tracker. Each photo in src/assets/portrait/ is a grayscale cut-out with an alpha channel
 * (transparent background, soft fade at the bottom). It is drawn on a canvas as a pixel halftone,
 * re-toned per theme so the portrait sits on the Light, Dark and Night backgrounds alike.
 * The variant matching the cursor direction is shown, so the head "looks" at the cursor.
 */

type Theme = 'light' | 'dark' | 'night'
type Tone = { peak: number; floor: number; gamma: number }
const TONES: Record<Theme, Tone> = {
  dark: { peak: 240, floor: 10, gamma: 1 },
  night: { peak: 222, floor: 8, gamma: 0.92 }, // slightly lifted so it stays readable on the deepest background
  light: { peak: 255, floor: 22, gamma: 0.78 }, // brighter mid-tones: fewer heavy black dots on paper
}

type Grid = { img: HTMLImageElement }

const currentTheme = (): Theme => {
  const t = document.documentElement.getAttribute('data-theme')
  return t === 'light' || t === 'night' ? t : 'dark'
}

function loadGrid(url: string): Promise<Grid> {
  return new Promise((resolveGrid, reject) => {
    const img = new Image()
    img.onload = () => resolveGrid({ img })
    img.onerror = reject
    img.src = url
  })
}

// deterministic per-pixel noise in [0,1): dissolves the fade into pixels without visible patterns
const hash = (x: number, y: number) => {
  let h = (x * 374761393 + y * 668265263) | 0
  h = (h ^ (h >>> 13)) * 1274126177
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

/**
 * Draws the portrait as a crisp 1-bit pixel halftone: the grey cut-out is resampled to about one dot per CSS pixel,
 * diffused with Floyd-Steinberg, then re-toned for the active theme. The alpha fade dissolves into pixels as well.
 */
function paint(canvas: HTMLCanvasElement, g: Grid, theme: Theme, cssWidth: number, hold = false): ImageData {
  const { img } = g
  const cols = Math.max(160, Math.round(cssWidth))
  const rows = Math.round((cols * img.naturalHeight) / img.naturalWidth)
  const off = document.createElement('canvas')
  off.width = cols
  off.height = rows
  const octx = off.getContext('2d', { willReadFrequently: true })!
  octx.imageSmoothingEnabled = true
  octx.imageSmoothingQuality = 'high'
  octx.drawImage(img, 0, 0, cols, rows)
  const src = octx.getImageData(0, 0, cols, rows).data

  const tone = TONES[theme]
  const lum = new Float32Array(cols * rows)
  for (let i = 0; i < lum.length; i++) lum[i] = 255 * Math.pow(src[i * 4] / 255, tone.gamma)
  canvas.width = cols
  canvas.height = rows
  const ctx = canvas.getContext('2d')!
  const out = ctx.createImageData(cols, rows)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x
      const a = src[i * 4 + 3] / 255
      const old = a < 0.98 ? lum[i] + (hash(x, y) - 0.5) * 70 : lum[i]
      const lit = old > 127
      const err = old - (lit ? 255 : 0)
      if (x + 1 < cols) lum[i + 1] += (err * 7) / 16
      if (y + 1 < rows) {
        if (x > 0) lum[i + cols - 1] += (err * 3) / 16
        lum[i + cols] += (err * 5) / 16
        if (x + 1 < cols) lum[i + cols + 1] += err / 16
      }
      if (a <= hash(y + 7, x + 3) * 0.96 + 0.02) continue
      const grey = lit ? tone.peak : tone.floor
      out.data[i * 4] = grey
      out.data[i * 4 + 1] = grey
      out.data[i * 4 + 2] = grey
      out.data[i * 4 + 3] = 255
    }
  }
  if (!hold) ctx.putImageData(out, 0, 0)
  return out
}

/**
 * Solid silhouette of the cut-out (same alpha as the portrait). It sits under the halftone as a black "eclipse" shape;
 * a CSS drop-shadow on it produces the rim light that follows the cursor.
 */
function paintMask(canvas: HTMLCanvasElement, g: Grid) {
  const cols = canvas.width
  const rows = canvas.height
  const ctx = canvas.getContext('2d')!
  ctx.clearRect(0, 0, cols, rows)
  ctx.imageSmoothingEnabled = true
  ctx.drawImage(g.img, 0, 0, cols, rows)
  const rgb = getComputedStyle(document.documentElement).getPropertyValue('--c-void').trim().split(/\s+/).join(',') || '10,10,10'
  ctx.globalCompositeOperation = 'source-in'
  ctx.fillStyle = `rgb(${rgb})`
  ctx.fillRect(0, 0, cols, rows)
  ctx.globalCompositeOperation = 'source-over'
}

/** One-off entrance: the dots materialise from the top down, like a scan resolving into a picture. */
function reveal(canvas: HTMLCanvasElement, full: ImageData, onDone: () => void): () => void {
  const { width: w, height: h } = full
  const ctx = canvas.getContext('2d')!
  const frame = ctx.createImageData(w, h)
  const order = new Float32Array(w * h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) order[y * w + x] = (y / h) * 0.78 + hash(x + 11, y + 5) * 0.22
  const DURATION = 1300
  const t0 = performance.now()
  let raf = 0
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / DURATION) * 1.02
    for (let i = 0; i < order.length; i++) {
      if (order[i] <= t) {
        const k = i * 4
        frame.data[k] = full.data[k]
        frame.data[k + 1] = full.data[k + 1]
        frame.data[k + 2] = full.data[k + 2]
        frame.data[k + 3] = full.data[k + 3]
      }
    }
    ctx.putImageData(frame, 0, 0)
    if (t < 1.02) raf = requestAnimationFrame(step)
    else {
      ctx.putImageData(full, 0, 0)
      onDone()
    }
  }
  raf = requestAnimationFrame(step)
  return () => cancelAnimationFrame(raf)
}

export default function HeadTracker() {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const maskRef = useRef<HTMLCanvasElement>(null)
  const grids = useRef<Partial<Record<VariantName, Grid>>>({})
  const [active, setActive] = useState<VariantName>(() => resolve('center'))
  const [ready, setReady] = useState(false)
  const revealed = useRef(false)

  // load every variant once
  useEffect(() => {
    let cancelled = false
    const names = Object.keys(variants) as VariantName[]
    Promise.all(names.map((n) => loadGrid(variants[n]!).then((g) => [n, g] as const)))
      .then((list) => {
        if (cancelled) return
        for (const [n, g] of list) grids.current[n] = g
        setReady(true)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  // draw whenever the variant or theme changes
  useEffect(() => {
    if (!ready) return
    let lastW = 0
    let stopReveal: (() => void) | null = null
    const draw = (force = true) => {
      const g = grids.current[active]
      const c = canvasRef.current
      if (!g || !c) return
      const w = Math.round(c.parentElement?.clientWidth ? c.parentElement.clientWidth - 48 : 300)
      if (!force && w === lastW) return
      lastW = w
      const m = maskRef.current
      if (m) {
        m.width = Math.max(160, w)
        m.height = Math.round((m.width * g.img.naturalHeight) / g.img.naturalWidth)
        paintMask(m, g)
      }
      stopReveal?.()
      stopReveal = null
      if (!revealed.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        revealed.current = true
        const full = paint(c, g, currentTheme(), w, true)
        stopReveal = reveal(c, full, () => (stopReveal = null))
      } else {
        revealed.current = true
        paint(c, g, currentTheme(), w)
      }
    }
    draw()
    const mo = new MutationObserver(() => draw())
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const ro = new ResizeObserver(() => draw(false))
    if (canvasRef.current?.parentElement) ro.observe(canvasRef.current.parentElement)
    return () => {
      stopReveal?.()
      mo.disconnect()
      ro.disconnect()
    }
  }, [ready, active])

  // follow the cursor
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let current: VariantName = 'center'
    let raf = 0
    let ex = 0
    let ey = 0
    // rim light: eases toward the cursor side of the head
    const gt = { x: 0, y: 0 }
    const gc = { x: 0, y: 0 }
    let gRaf = 0
    const glowStep = () => {
      gc.x += (gt.x - gc.x) * 0.12
      gc.y += (gt.y - gc.y) * 0.12
      boxRef.current?.style.setProperty('--gx', `${gc.x.toFixed(1)}px`)
      boxRef.current?.style.setProperty('--gy', `${gc.y.toFixed(1)}px`)
      gRaf = Math.abs(gt.x - gc.x) + Math.abs(gt.y - gc.y) > 0.2 ? requestAnimationFrame(glowStep) : 0
    }

    const compute = () => {
      raf = 0
      const box = boxRef.current
      if (!box) return
      const r = box.getBoundingClientRect()
      const dx = ex - (r.left + r.width / 2)
      const dy = ey - (r.top + r.height * 0.3) // roughly the face
      const dist = Math.hypot(dx, dy)
      const dead = Math.max(90, window.innerWidth * 0.09)
      const leaveDead = current === 'center' ? dead : dead * 0.8

      let next: VariantName = 'center'
      if (dist > leaveDead) {
        const deg = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360
        let idx = Math.round(deg / 45) % 8
        if (current !== 'center') {
          const ci = DIRECTIONS.indexOf(current as Direction)
          const diff = Math.abs(((deg - ci * 45 + 540) % 360) - 180)
          if (diff <= 22.5 + 7) idx = ci
        }
        next = DIRECTIONS[idx]
      }
      if (next !== current) {
        current = next
        setActive(resolve(next))
      }
    }
    const onMove = (e: PointerEvent) => {
      ex = e.clientX
      ey = e.clientY
      const b = boxRef.current
      if (b) {
        // the card drifts a few pixels toward the cursor
        const r = b.getBoundingClientRect()
        const nx = Math.max(-1, Math.min(1, (ex - (r.left + r.width / 2)) / window.innerWidth))
        const ny = Math.max(-1, Math.min(1, (ey - (r.top + r.height / 2)) / window.innerHeight))
        b.style.setProperty('--tx', `${(nx * 8).toFixed(1)}px`)
        b.style.setProperty('--ty', `${(ny * 6).toFixed(1)}px`)
        gt.x = nx * 26
        gt.y = ny * 26
        if (!gRaf) gRaf = requestAnimationFrame(glowStep)
      }
      if (!raf) raf = requestAnimationFrame(compute)
    }
    const onLeave = () => {
      current = 'center'
      setActive(resolve('center'))
      boxRef.current?.style.setProperty('--tx', '0px')
      boxRef.current?.style.setProperty('--ty', '0px')
      gt.x = 0
      gt.y = 0
      if (!gRaf) gRaf = requestAnimationFrame(glowStep)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(gRaf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <figure ref={boxRef} className="portrait-card mx-auto w-full max-w-[360px]">
      <div
        className="portrait-stage relative overflow-hidden border border-line/70 px-6 pt-8"
        role="img"
        aria-label={`Monochrome halftone portrait of ${profile.name}, lit from behind. The light and the head follow your cursor.`}
      >
        <div className="relative">
          <canvas ref={maskRef} aria-hidden="true" className="portrait-mask block h-auto w-full" />
          <canvas
            ref={canvasRef}
            data-portrait
            aria-hidden="true"
            className="absolute inset-0 block h-full w-full [image-rendering:pixelated]"
          />
        </div>
      </div>
      <figcaption className="px-3 pt-4 text-center font-mono">
        <p className="text-sm font-bold text-ink">{profile.name}</p>
        <p className="mt-1 text-xs text-steel">SOC Analyst</p>
        <p className="text-xs text-dim">Radenta Technologies Inc.</p>
      </figcaption>
    </figure>
  )
}
