'use client'

/**
 * Glassmorphism Folder Cards component
 * Created by Kedhareswer Naidu on 21st.dev
 * License: MIT
 * Source: https://21st.dev/@kedhareswer/components/glass-folder-cards
 *
 * Adapted for Next.js 16 / React 19 / Tailwind CSS 4 with custom item extensions
 * for Kishore S's developer portfolio.
 */

import React, { useState, useEffect, useRef, useCallback, useId } from 'react'
import Image from 'next/image'
import { ExternalLink, BookOpen, ChevronRight } from 'lucide-react'
import { GithubIcon } from '@/components/ui/icons'

// ── Types ─────────────────────────────────────────────────────────────
export type ArtRecipeName = 'aurora' | 'ember' | 'dusk' | 'glacier' | 'verdant' | 'none'

export interface ArtRecipe {
  style: 'streak' | 'marble'
  colors: string[]
  scale?: number
  warp?: number
  angle?: number
  gloss?: number
  veins?: number
}

export interface GlassFolderFile {
  id?: string
  name: string
  meta?: string
  description?: string
  tags?: string[]
  image?: string
  art?: ArtRecipeName
  href?: string
  github?: string
  demo?: string | null
  accentColor?: string
  onCaseStudy?: () => void
}

export interface GlassFolderMenuItem {
  label: string
  danger?: boolean
  onSelect?: () => void
}

export interface GlassFolderProps {
  label?: string
  meta?: string
  tone?: 'light' | 'dark'
  art?: ArtRecipeName
  seed?: number
  image?: string
  accentColor?: string
  accentRgb?: string
  files?: GlassFolderFile[]
  action?: 'add' | 'more' | 'none'
  onAdd?: () => void
  onFilesChange?: (files: GlassFolderFile[]) => void
  menu?: GlassFolderMenuItem[]
  labelPlacement?: 'bottom-left' | 'top-left' | 'top-right'
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onFileSelect?: (file: GlassFolderFile, index: number) => void
  width?: number
  appear?: boolean
  appearDelay?: number
  className?: string
  style?: React.CSSProperties
  icon?: React.ReactNode
}

// ── Generative Art Algorithms ─────────────────────────────────────────
const ART_RECIPES: Record<string, ArtRecipe> = {
  aurora: {
    style: 'streak',
    colors: ['#f4efe9', '#e9c2b8', '#c2433f', '#2a1e2a', '#22395e', '#6f97c2', '#e5edf4'],
    scale: 0.7,
    warp: 1.4,
    angle: -0.62,
    gloss: 0.18,
    veins: 0,
  },
  ember: {
    style: 'marble',
    colors: ['#07090c', '#16252c', '#3d5f68', '#1a1416', '#a3201a', '#ef4a2b', '#ff8a5c'],
    scale: 0.62,
    warp: 3.2,
    angle: -0.5,
    gloss: 0.55,
    veins: 0.6,
  },
  dusk: {
    style: 'marble',
    colors: ['#120c18', '#3e2850', '#8f6c9c', '#2b1a24', '#b3502f', '#eab08a', '#fbe7d2'],
    scale: 0.75,
    warp: 3.6,
    angle: 0.8,
    gloss: 0.5,
    veins: 0.5,
  },
  glacier: {
    style: 'streak',
    colors: ['#f7f8fa', '#d9e2ea', '#9fb4c7', '#e8edf2', '#bccbd8', '#ffffff'],
    scale: 0.7,
    warp: 1.6,
    angle: 0.35,
    gloss: 0.25,
    veins: 0,
  },
  verdant: {
    style: 'marble',
    colors: ['#070b08', '#173024', '#4f7a5a', '#141812', '#a7843a', '#e9cf87', '#fbf3d6'],
    scale: 0.7,
    warp: 3.4,
    angle: 2.1,
    gloss: 0.5,
    veins: 0.5,
  },
}

function hexToRgb(hex: string): [number, number, number] {
  let cleaned = hex.trim().replace(/^#/, '')
  if (cleaned.length === 3) {
    cleaned = cleaned[0] + cleaned[0] + cleaned[1] + cleaned[1] + cleaned[2] + cleaned[2]
  }
  const val = /^[0-9a-f]{6}$/i.test(cleaned) ? parseInt(cleaned, 16) : 0x808080
  return [(val >> 16) & 255, (val >> 8) & 255, val & 255]
}

function prng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let d = s
    d = Math.imul(d ^ (d >>> 15), d | 1)
    d ^= d + Math.imul(d ^ (d >>> 7), d | 61)
    return ((d ^ (d >>> 14)) >>> 0) / 4294967296
  }
}

function hashString(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 16777619)
  }
  return h >>> 0
}

function makeFbm(seed: number) {
  const rnd = prng(seed)
  const perm = new Uint8Array(512)
  const grad = new Float32Array(512)
  const source: number[] = []
  for (let i = 0; i < 256; i++) source.push(i)
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    const tmp = source[i]
    source[i] = source[j]
    source[j] = tmp
  }
  for (let i = 0; i < 512; i++) perm[i] = source[i & 255]
  for (let i = 0; i < 256; i++) {
    const theta = rnd() * Math.PI * 2
    grad[i * 2] = Math.cos(theta)
    grad[i * 2 + 1] = Math.sin(theta)
  }

  const noise = (x: number, y: number) => {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const xf = x - xi
    const yf = y - yi
    const X = xi & 255
    const Y = yi & 255
    const g00 = perm[X + perm[Y]] * 2
    const g10 = perm[X + 1 + perm[Y]] * 2
    const g01 = perm[X + perm[Y + 1]] * 2
    const g11 = perm[X + 1 + perm[Y + 1]] * 2
    const n00 = grad[g00] * xf + grad[g00 + 1] * yf
    const n10 = grad[g10] * (xf - 1) + grad[g10 + 1] * yf
    const n01 = grad[g01] * xf + grad[g01 + 1] * (yf - 1)
    const n11 = grad[g11] * (xf - 1) + grad[g11 + 1] * (yf - 1)
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10)
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10)
    return n00 + u * (n10 - n00) + v * (n01 - n00 + u * (n11 - n01 - n10 + n00))
  }

  return (x: number, y: number, octaves: number) => {
    let sum = 0
    let amp = 0.5
    let nx = x
    let ny = y
    for (let o = 0; o < octaves; o++) {
      sum += amp * noise(nx, ny)
      const nxNext = 1.6 * nx + 1.2 * ny + 7.1
      ny = -1.2 * nx + 1.6 * ny + 3.3
      nx = nxNext
      amp *= 0.5
    }
    return sum
  }
}

function createArtJob(width: number, height: number, recipe: ArtRecipe, seed: number) {
  const w = Math.max(1, Math.round(width))
  const h = Math.max(1, Math.round(height))
  const colorList = recipe.colors.length >= 2 ? recipe.colors : ['#111111', '#eeeeee']
  const stops = colorList.map((c, i) => ({ t: i / (colorList.length - 1), c: hexToRgb(c) }))
  const scale = recipe.scale ?? 0.7
  const warp = recipe.warp ?? 3
  const gloss = recipe.gloss ?? 0.4
  const veins = recipe.veins ?? 0
  const isStreak = recipe.style === 'streak'
  const fbm = makeFbm(seed * 977 + 13)
  const rnd = prng(seed + 1)
  const ox = rnd() * 50
  const oy = rnd() * 50
  const angle = (recipe.angle ?? 0) + (rnd() - 0.5) * 0.5
  const cosA = Math.cos(angle)
  const sinA = Math.sin(angle)
  const minDim = Math.min(w, h)
  const gridW = Math.ceil(w / 2) + 3
  const gridH = Math.ceil(h / 2) + 3
  const fieldA = new Float32Array(gridW * gridH)
  const fieldD = new Float32Array(gridW * gridH)
  const upA = new Float32Array(w * h)
  const upD = new Float32Array(w * h)
  const pixels = new Uint8ClampedArray(w * h * 4)
  let currentRow = 0

  const computeRow = (y: number) => {
    for (let x = 0; x < gridW; x++) {
      const nx = ((x - 1) * 2 - w / 2) / minDim
      const ny = ((y - 1) * 2 - h / 2) / minDim
      let rx = (nx * cosA - ny * sinA) * scale
      let ry = (nx * sinA + ny * cosA) * scale
      if (isStreak) {
        rx *= 0.14
        ry *= 2.2
      }
      rx += ox
      ry += oy
      const n1 = fbm(rx, ry, 3)
      const n2 = fbm(rx + 5.2, ry + 1.3, 3)
      const w1 = fbm(rx + warp * n1 + 1.7, ry + warp * n2 + 9.2, 3)
      const w2 = fbm(rx + warp * n1 + 8.3, ry + warp * n2 + 2.8, 3)
      fieldA[y * gridW + x] = fbm(rx + warp * w1, ry + warp * w2, 4)
      fieldD[y * gridW + x] = Math.sqrt(n1 * n1 + n2 * n2)
    }
  }

  const upsample = () => {
    const cr = (p0: number, p1: number, p2: number, p3: number) =>
      (-p0 + 9 * p1 + 9 * p2 - p3) / 16
    const interim = new Float32Array(w * gridH)

    for (let y = 0; y < gridH; y++) {
      const rowOffset = y * gridW
      for (let x = 0; x < w; x++) {
        const mx = (x >> 1) + 1
        interim[y * w + x] =
          x & 1
            ? cr(
                fieldA[rowOffset + mx - 1],
                fieldA[rowOffset + mx],
                fieldA[rowOffset + mx + 1],
                fieldA[rowOffset + mx + 2]
              )
            : fieldA[rowOffset + mx]
      }
    }

    for (let y = 0; y < h; y++) {
      const my = (y >> 1) + 1
      for (let x = 0; x < w; x++) {
        upA[y * w + x] =
          y & 1
            ? cr(
                interim[(my - 1) * w + x],
                interim[my * w + x],
                interim[(my + 1) * w + x],
                interim[(my + 2) * w + x]
              )
            : interim[my * w + x]

        const mx = (x >> 1) + 1
        const d0 = fieldD[my * gridW + mx]
        const dX = x & 1 ? (d0 + fieldD[my * gridW + mx + 1]) / 2 : d0
        const dY =
          y & 1
            ? x & 1
              ? (fieldD[(my + 1) * gridW + mx] + fieldD[(my + 1) * gridW + mx + 1]) / 2
              : fieldD[(my + 1) * gridW + mx]
            : dX
        upD[y * w + x] = (dX + dY) / 2
      }
    }
  }

  const colorize = () => {
    const samples: number[] = []
    const step = Math.max(1, Math.floor(upA.length / 4096))
    for (let i = 0; i < upA.length; i += step) samples.push(upA[i])
    samples.sort((a, b) => a - b)
    const lo = samples[Math.floor(samples.length * 0.02)]
    const hi = samples[Math.floor(samples.length * 0.98)]
    const invRange = 1 / (hi - lo || 1)
    const lx = -0.55
    const ly = -0.65
    const lz = 0.52
    const norm = invRange * minDim * 0.012

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x
        let t = (upA[idx] - lo) * invRange
        t = t < 0 ? 0 : t > 1 ? 1 : t
        let k = 1
        while (k < stops.length - 1 && stops[k].t < t) k++
        const s0 = stops[k - 1]
        const s1 = stops[k]
        let localT = (t - s0.t) / (s1.t - s0.t || 1)
        localT = localT < 0 ? 0 : localT > 1 ? 1 : localT
        localT = localT * localT * (3 - 2 * localT)

        const dx = (upA[x < w - 1 ? idx + 1 : idx] - upA[x > 0 ? idx - 1 : idx]) * norm
        const dy = (upA[y < h - 1 ? idx + w : idx] - upA[y > 0 ? idx - w : idx]) * norm
        const dot = (-dx * lx - dy * ly + lz) / Math.sqrt(dx * dx + dy * dy + 1)
        const spec = Math.pow(dot > 0 ? dot : 0, 24) * gloss * 255
        const detail = 1 + 0.035 * Math.sin(t * 150 + upD[idx] * 24)
        const vein = veins * Math.max(0, 1 - Math.abs(upD[idx] - 0.42) * 14) * 0.6
        const shade = (0.82 + 0.28 * dot) * detail * (1 - vein)

        const r = (s0.c[0] + (s1.c[0] - s0.c[0]) * localT) * shade + spec
        const g = (s0.c[1] + (s1.c[1] - s0.c[1]) * localT) * shade + spec
        const b = (s0.c[2] + (s1.c[2] - s0.c[2]) * localT) * shade + spec

        pixels[idx * 4] = Math.min(255, Math.max(0, r))
        pixels[idx * 4 + 1] = Math.min(255, Math.max(0, g))
        pixels[idx * 4 + 2] = Math.min(255, Math.max(0, b))
        pixels[idx * 4 + 3] = 255
      }
    }
  }

  return {
    width: w,
    height: h,
    pixels,
    step: (batch: number) => {
      if (currentRow >= gridH) return true
      const target = Math.min(gridH, currentRow + Math.max(1, batch))
      while (currentRow < target) {
        computeRow(currentRow++)
      }
      if (currentRow < gridH) return false
      upsample()
      colorize()
      return true
    },
  }
}

type ArtJob = ReturnType<typeof createArtJob>

const artCache = new Map<string, Promise<HTMLCanvasElement>>()
const artQueue: { job: ArtJob; priority: number; done: (c: HTMLCanvasElement) => void }[] = []
let isPumping = false

function pumpArt() {
  if (isPumping) return
  isPumping = true
  const tick = () => {
    const deadline = performance.now() + 8
    while (artQueue.length && performance.now() < deadline) {
      const item = artQueue[0]
      if (item.job.step(4)) {
        artQueue.shift()
        const canvas = document.createElement('canvas')
        canvas.width = item.job.width
        canvas.height = item.job.height
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.putImageData(
            new ImageData(item.job.pixels, item.job.width, item.job.height),
            0,
            0
          )
        }
        item.done(canvas)
      }
    }
    if (artQueue.length) {
      requestAnimationFrame(tick)
    } else {
      isPumping = false
    }
  }
  requestAnimationFrame(tick)
}

function renderArtAsync(
  recipe: ArtRecipe,
  seed: number,
  w: number,
  h: number,
  priority: number
): Promise<HTMLCanvasElement> {
  const key = JSON.stringify([recipe, seed, w, h])
  let promise = artCache.get(key)
  if (!promise) {
    promise = new Promise<HTMLCanvasElement>((resolve) => {
      let idx = artQueue.length
      while (idx > 1 && artQueue[idx - 1].priority > priority) idx--
      artQueue.splice(idx, 0, {
        job: createArtJob(w, h, recipe, seed),
        priority,
        done: resolve,
      })
      pumpArt()
    })
    artCache.set(key, promise)
  }
  return promise
}

function ArtCanvas({
  art,
  seed,
  w,
  h,
  density = 1,
  priority = 0,
  className,
}: {
  art: ArtRecipeName
  seed: number
  w: number
  h: number
  density?: number
  priority?: number
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const recipe = ART_RECIPES[art] || ART_RECIPES.aurora
  const serialized = JSON.stringify(recipe)
  const targetW = Math.round(w * density)
  const targetH = Math.round(h * density)

  useEffect(() => {
    let alive = true
    setReady(false)
    renderArtAsync(JSON.parse(serialized), seed, targetW, targetH, priority).then((rendered) => {
      if (!alive) return
      const canvas = canvasRef.current
      if (canvas) {
        canvas.width = rendered.width
        canvas.height = rendered.height
        const ctx = canvas.getContext('2d')
        ctx?.drawImage(rendered, 0, 0)
        setReady(true)
      }
    })
    return () => {
      alive = false
    }
  }, [serialized, seed, targetW, targetH, priority])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      data-ready={ready || undefined}
      style={{ width: w, height: h, maxWidth: 'none' }}
    />
  )
}

// ── SVG Constants ─────────────────────────────────────────────────────
const STAGE_WIDTH = 340
const STAGE_HEIGHT = 272
const STAGE_LIFT_OFFSET = 54
const FLAP_GAP = 74
const FRONT_HEIGHT = STAGE_HEIGHT - FLAP_GAP // 198
const SHEET_WIDTH = 272
const SHEET_HEIGHT = 184

const BACK_PATH =
  'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z'
const FRONT_PATH =
  'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 ' +
  (FRONT_HEIGHT - 22) +
  'A22 22 0 0 1 318 ' +
  FRONT_HEIGHT +
  'L22 ' +
  FRONT_HEIGHT +
  'A22 22 0 0 1 0 ' +
  (FRONT_HEIGHT - 22) +
  'Z'

const MAX_VISIBLE_FILES = 4

function fanSlot(index: number, total: number) {
  return total <= 1 ? 0 : (index / (total - 1)) * 2 - 1
}

// ── CSS Styles ────────────────────────────────────────────────────────
const GLASS_FOLDER_CSS = `
.gf-root {
  --gf-px: 0;
  --gf-py: 0;
  --gf-ease: cubic-bezier(.2, .8, .2, 1);
  --gf-spring: cubic-bezier(.34, 1.36, .5, 1);
  --gf-hinge: 0deg;
  --gf-lift: 42px;
  --gf-spread: 0px;
  --gf-fan: 0deg;
  --gf-stack: 15px;
  --gf-ink: #141416;
  --gf-ink-soft: rgba(20, 20, 22, .55);
  position: relative;
  display: inline-block;
  flex: none;
  vertical-align: top;
  font-family: inherit;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.gf-root[data-tone="dark"] { --gf-ink: #f5f5f7; --gf-ink-soft: rgba(245, 245, 247, .75); }
.gf-root:hover, .gf-root:focus-within { --gf-hinge: -11deg; --gf-lift: -34px; --gf-spread: 8px; --gf-fan: 1.4deg; --gf-stack: 10px; }
.gf-root[data-open] { --gf-hinge: -24deg; --gf-lift: -96px; --gf-spread: 44px; --gf-fan: 5.5deg; --gf-stack: 32px; }

.gf-stage {
  position: absolute;
  left: 0;
  top: 0;
  width: 340px;
  height: 272px;
  transform-origin: 0 0;
}
.gf-tilt {
  position: absolute;
  inset: 0;
  transform: perspective(1400px) rotateX(calc(var(--gf-py) * -4deg)) rotateY(calc(var(--gf-px) * 5deg));
  transition: transform .9s var(--gf-ease);
}

.gf-shadow {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: -6px;
  height: 60px;
  border-radius: 40px;
  background: rgba(16, 18, 24, .34);
  filter: blur(22px);
  transform: translateX(calc(var(--gf-px) * -8px));
  transition: transform .9s var(--gf-ease), opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-shadow { background: rgba(0, 0, 0, .85); }

.gf-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(32, 34, 54, 0.9) 0%, rgba(18, 19, 32, 0.98) 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.18);
}
.gf-root[data-tone="light"] .gf-back {
  background: linear-gradient(180deg, rgba(248, 250, 253, 0.95) 0%, rgba(235, 240, 248, 0.98) 100%);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.9);
}
.gf-art {
  position: absolute;
  left: -12px;
  top: -12px;
  max-width: none;
  object-fit: cover;
  transform: translate(calc(var(--gf-px) * -7px), calc(var(--gf-py) * -6px)) scale(1.02);
  transition: transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);
}
canvas.gf-art { opacity: 0; filter: blur(14px) saturate(.6); }
canvas.gf-art[data-ready] { opacity: 1; filter: none; }
.gf-back-sheen {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .22) 0%, rgba(255, 255, 255, 0) 22%),
    radial-gradient(120% 80% at 80% 0%, rgba(255, 255, 255, .16), rgba(255, 255, 255, 0) 60%);
  pointer-events: none;
}

.gf-rim {
  position: absolute;
  left: 0;
  top: 0;
  max-width: none;
  overflow: visible;
  pointer-events: none;
  fill: none;
}
.gf-back-rim { width: 340px; height: 272px; }
.gf-back-rim path { stroke: rgba(255, 255, 255, .22); stroke-width: 1.2; }

/* ---- files container ------------------------------------------------ */
.gf-files {
  position: absolute;
  left: 0;
  top: 0;
  width: 340px;
  height: 272px;
  pointer-events: none;
  z-index: 5;
  transition: opacity .4s var(--gf-ease), visibility .4s;
}
.gf-root:not([data-open]) .gf-files {
  overflow: hidden;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
.gf-root[data-open] .gf-files {
  overflow: visible;
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}
.gf-sheet-slot { display: contents; }
.gf-sheet {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  left: 34px;
  top: 96px;
  width: 272px;
  height: 184px;
  border-radius: 18px;
  overflow: hidden;
  cursor: pointer;
  pointer-events: auto;
  background: linear-gradient(180deg, #242438 0%, #111122 100%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .18),
    0 0 0 .5px rgba(255, 255, 255, .08),
    0 16px 32px -8px rgba(0, 0, 0, .8);
  transform-origin: 50% 100%;
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1))
    rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));
  transition:
    transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms),
    box-shadow .4s var(--gf-ease),
    translate .9s var(--gf-ease),
    opacity .5s var(--gf-ease);
}
.gf-root:not([data-open]) .gf-sheet {
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  transform: translateY(40px) scale(0.95);
}
.gf-root[data-open] .gf-sheet {
  opacity: 1;
  pointer-events: auto;
  visibility: visible;
}
.gf-root[data-open] .gf-sheet:hover,
.gf-root[data-open] .gf-sheet:focus-visible {
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px))
    rotate(calc(var(--gf-slot) * var(--gf-fan) * .5));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .3), 0 0 0 1px rgba(167, 139, 250, .4), 0 24px 44px -10px rgba(0, 0, 0, .85);
  transition-delay: 0s;
}
.gf-sheet:focus-visible { outline: 2px solid #a78bfa; outline-offset: 2px; }
.gf-sheet-art {
  position: absolute;
  left: 0;
  top: 0;
  width: 272px;
  height: 184px;
  max-width: none;
  object-fit: cover;
  transition: opacity .9s var(--gf-ease), filter .9s var(--gf-ease);
}
canvas.gf-sheet-art { opacity: 0; filter: blur(10px); }
canvas.gf-sheet-art[data-ready] { opacity: 1; filter: none; }

.gf-sheet-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(17, 17, 33, 0.45) 0%, rgba(12, 12, 24, 0.92) 55%, rgba(8, 8, 17, 0.98) 100%);
  pointer-events: none;
}

.gf-sheet-content {
  position: absolute;
  inset: 0;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 2;
}

.gf-sheet-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.gf-sheet-name {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #ffffff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gf-sheet-meta {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 9.5px;
  letter-spacing: 0.02em;
  color: #a78bfa;
  font-weight: 600;
  text-transform: uppercase;
}

.gf-sheet-desc {
  font-size: 10.5px;
  line-height: 1.35;
  color: #cbd5e1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 4px;
}

.gf-sheet-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  margin-top: 6px;
}
.gf-sheet-tag {
  font-size: 8.5px;
  font-weight: 600;
  padding: 1.5px 5.5px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #e2e8f0;
}

.gf-sheet-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding-top: 6px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.gf-btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  padding: 3px 7px;
  border-radius: 9999px;
  text-decoration: none;
  transition: all .2s var(--gf-ease);
}
.gf-btn-secondary {
  background: rgba(255, 255, 255, 0.08);
  color: #e2e8f0;
  border: 1px solid rgba(255, 255, 255, 0.15);
}
.gf-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}
.gf-btn-primary {
  background: #a78bfa;
  color: #0d0c1d;
  font-weight: 700;
}
.gf-btn-primary:hover {
  filter: brightness(1.15);
}

/* ---- front flap ---------------------------------------------------- */
.gf-front {
  position: absolute;
  left: 0;
  top: 74px;
  width: 340px;
  height: 198px;
  z-index: 10;
  -webkit-backdrop-filter: blur(28px) saturate(1.8);
  backdrop-filter: blur(28px) saturate(1.8);
  transform-origin: 50% 100%;
  transform: perspective(760px) rotateX(var(--gf-hinge));
  transition: transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);
}
.gf-tint {
  position: absolute;
  inset: 0;
}
.gf-root[data-tone="dark"] .gf-tint {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.20) 0%,
    rgba(255, 255, 255, 0.06) 42%,
    rgba(167, 139, 250, 0.10) 100%
  );
  box-shadow: inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 2px 0 rgba(0, 0, 0, 0.25);
}
.gf-root[data-tone="light"] .gf-tint {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.88) 0%,
    rgba(255, 255, 255, 0.55) 42%,
    rgba(255, 255, 255, 0.72) 100%
  );
  box-shadow: inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 2px 0 rgba(0, 0, 0, 0.05);
}
.gf-spec {
  position: absolute;
  inset: 0;
  background: radial-gradient(320px 240px at calc(50% + var(--gf-px) * 46%) calc(25% + var(--gf-py) * 40%), rgba(255, 255, 255, .5), rgba(255, 255, 255, 0) 70%);
  mix-blend-mode: screen;
  opacity: .32;
  transition: background-position .6s var(--gf-ease);
  pointer-events: none;
}
.gf-front-rim { width: 340px; height: 198px; }
.gf-front-rim path { stroke-width: 1.6; stroke: rgba(255, 255, 255, 0.65); opacity: .88; transition: stroke-width .3s var(--gf-ease); }
.gf-root[data-tone="light"] .gf-front-rim path { stroke: rgba(255, 255, 255, 0.95); opacity: .98; }

.gf-hit {
  all: unset;
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: pointer;
}
.gf-hit:focus-visible ~ .gf-label .gf-title { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path { stroke-width: 3.5; }

.gf-label {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 3px;
  max-width: 220px;
  pointer-events: none;
  color: var(--gf-ink);
}
.gf-root[data-place="bottom-left"] .gf-label { left: 24px; bottom: 24px; }
.gf-root[data-place="top-left"] .gf-label { left: 24px; top: 30px; }
.gf-root[data-place="top-right"] .gf-label { right: 26px; top: 44px; align-items: flex-start; }
.gf-title {
  font-size: 19px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -.02em;
  color: #ffffff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}
.gf-root[data-tone="light"] .gf-title {
  color: #0f172a;
  text-shadow: none;
}
.gf-meta {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .05em;
  text-transform: uppercase;
  color: var(--gf-ink-soft);
  white-space: nowrap;
}

/* ---- pocket preview cards (shows what is inside when closed) -------- */
.gf-pocket {
  position: absolute;
  left: 0;
  top: 0;
  width: 340px;
  height: 272px;
  z-index: 4;
  pointer-events: none;
}
.gf-pocket-card {
  position: absolute;
  overflow: hidden;
  border-radius: 12px;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.45s ease;
  transform-origin: bottom center;
  display: flex;
  flex-direction: column;
}
.gf-root[data-tone="dark"] .gf-pocket-card {
  background: #17182b;
  border: 1px solid rgba(255, 255, 255, 0.24);
  box-shadow: 0 12px 28px -6px rgba(0, 0, 0, 0.7), 0 0 16px -2px var(--card-accent, rgba(167, 139, 250, 0.35));
}
.gf-root[data-tone="light"] .gf-pocket-card {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 10px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 8px rgba(0, 0, 0, 0.06);
}
.gf-pocket-card-0 {
  left: 20px;
  top: 8px;
  width: 156px;
  height: 128px;
  transform: rotate(-5deg) translateY(0);
  z-index: 4;
}
.gf-pocket-card-1 {
  right: 20px;
  top: 6px;
  width: 156px;
  height: 128px;
  transform: rotate(4deg) translateY(-2px);
  z-index: 5;
}
.gf-pocket-card-single {
  left: 50%;
  top: 8px;
  width: 196px;
  height: 128px;
  transform: translateX(-50%) rotate(-1deg) translateY(0);
  z-index: 5;
}
.gf-root:hover .gf-pocket-card-0 {
  transform: rotate(-7.5deg) translateY(-24px);
  box-shadow: 0 20px 36px -4px rgba(0, 0, 0, 0.85), 0 0 24px -2px var(--card-accent, rgba(167, 139, 250, 0.5));
}
.gf-root:hover .gf-pocket-card-1 {
  transform: rotate(6.5deg) translateY(-26px);
  box-shadow: 0 20px 36px -4px rgba(0, 0, 0, 0.85), 0 0 24px -2px var(--card-accent, rgba(167, 139, 250, 0.5));
}
.gf-root:hover .gf-pocket-card-single {
  transform: translateX(-50%) translateY(-24px);
  box-shadow: 0 20px 36px -4px rgba(0, 0, 0, 0.85), 0 0 24px -2px var(--card-accent, rgba(96, 165, 250, 0.5));
}
.gf-doc-header {
  position: relative;
  z-index: 3;
  padding: 5px 8px;
  display: flex;
  align-items: center;
}
.gf-root[data-tone="dark"] .gf-doc-header {
  background: rgba(23, 24, 43, 0.95);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}
.gf-root[data-tone="light"] .gf-doc-header {
  background: rgba(248, 250, 252, 0.95);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}
.gf-doc-tab {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
}
.gf-doc-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  flex-shrink: 0;
}
.gf-doc-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gf-root[data-tone="dark"] .gf-doc-title {
  color: #f1f5f9;
}
.gf-root[data-tone="light"] .gf-doc-title {
  color: #0f172a;
}
.gf-doc-body {
  position: relative;
  flex: 1;
  width: 100%;
  overflow: hidden;
}
.gf-pocket-thumb {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}
.gf-pocket-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(8, 8, 17, 0.05) 0%, rgba(8, 8, 17, 0.4) 60%, rgba(8, 8, 17, 0.85) 100%);
}
.gf-root[data-tone="light"] .gf-pocket-scrim {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 60%, rgba(255, 255, 255, 0.6) 100%);
}

.gf-open-affordance {
  position: absolute;
  right: 20px;
  bottom: 20px;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(12px);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.2s ease, border-color 0.2s ease;
  pointer-events: none;
}
.gf-root[data-tone="light"] .gf-open-affordance {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(0, 0, 0, 0.12);
  color: #0f172a;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
.gf-root:hover .gf-open-affordance {
  transform: translateX(3px) scale(1.08);
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.55);
}
.gf-root[data-tone="light"]:hover .gf-open-affordance {
  background: #ffffff;
  border-color: rgba(0, 0, 0, 0.2);
}
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.35);
  box-shadow: 0 0 12px rgba(167, 139, 250, 0.3);
}

/* ---- entrance animation -------------------------------------------- */
.gf-root:not([data-entered]) .gf-back,
.gf-root:not([data-entered]) .gf-back-rim { translate: 0 22px; opacity: 0; }
.gf-root:not([data-entered]) .gf-sheet { translate: 0 -120px; opacity: 0; }
.gf-root:not([data-entered]) .gf-front { translate: 0 46px; opacity: 0; }
.gf-root:not([data-entered]) .gf-key { opacity: 0; scale: .6; }
.gf-root:not([data-entered]) .gf-shadow { opacity: 0; }
.gf-back, .gf-back-rim { transition: translate 1s var(--gf-ease), opacity .9s var(--gf-ease); }
.gf-root[data-entered] .gf-sheet { transition-delay: calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms); }
.gf-root[data-entered] .gf-front { transition-delay: 0s, .42s, .42s; }
.gf-key { transition: transform .35s var(--gf-spring), opacity .6s var(--gf-ease) .7s, scale .7s var(--gf-spring) .7s; }

@media (prefers-reduced-motion: reduce) {
  .gf-root *, .gf-root *::before, .gf-root *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation: none !important;
  }
  .gf-tilt { transform: none; }
}
`

// ── Main GlassFolder Component ────────────────────────────────────────
export function GlassFolder({
  label = 'My Files',
  meta,
  tone = 'dark',
  art = 'aurora',
  seed = 3,
  image,
  accentColor = '#A78BFA',
  accentRgb = '167, 139, 250',
  files = [],
  action = 'none',
  onAdd,
  onFilesChange,
  menu = [],
  labelPlacement = 'bottom-left',
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onFileSelect,
  width = 340,
  appear = true,
  appearDelay = 0,
  className,
  style,
  icon,
}: GlassFolderProps) {
  const id = useId().replace(/:/g, '')
  const rootRef = useRef<HTMLDivElement>(null)
  const filesRef = useRef<HTMLDivElement>(null)
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [entered, setEntered] = useState(!appear)

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) {
        setInternalOpen(next)
      }
      onOpenChange?.(next)
    },
    [controlledOpen, onOpenChange]
  )

  const scale = width / STAGE_WIDTH
  const displayMeta = meta ?? `${files.length} ${files.length === 1 ? 'project' : 'projects'}`

  // Entrance observer
  useEffect(() => {
    if (!appear) return
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEntered(true)
      return
    }
    let timer = 0
    const obs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        obs.disconnect()
        timer = window.setTimeout(() => setEntered(true), appearDelay)
      }
    })
    obs.observe(el)
    return () => {
      obs.disconnect()
      window.clearTimeout(timer)
    }
  }, [appear, appearDelay])

  // Pointer tilt tracking
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    let raf = 0
    let px = 0
    let py = 0

    const updateStyle = () => {
      raf = 0
      el.style.setProperty('--gf-px', px.toFixed(3))
      el.style.setProperty('--gf-py', py.toFixed(3))
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const rect = el.getBoundingClientRect()
      px = ((e.clientX - rect.left) / rect.width) * 2 - 1
      py = ((e.clientY - rect.top) / rect.height) * 2 - 1
      if (!raf) raf = requestAnimationFrame(updateStyle)
    }

    const onPointerLeave = () => {
      px = 0
      py = 0
      if (!raf) raf = requestAnimationFrame(updateStyle)
    }

    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerleave', onPointerLeave)
    return () => {
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Keyboard controls: Escape closes folder
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, setOpen])

  // Manage inert attribute on files when folder is closed
  useEffect(() => {
    if (filesRef.current) {
      filesRef.current.toggleAttribute('inert', !isOpen)
    }
  }, [isOpen])

  const visibleFiles = files.slice(Math.max(0, files.length - MAX_VISIBLE_FILES))
  const offset = Math.max(0, files.length - MAX_VISIBLE_FILES)

  return (
    <div
      ref={rootRef}
      className={`gf-root ${className || ''}`}
      data-tone={tone}
      data-open={isOpen || undefined}
      data-entered={entered || undefined}
      data-place={labelPlacement}
      style={{
        width,
        height: (STAGE_HEIGHT + STAGE_LIFT_OFFSET) * scale,
        ...style,
      }}
    >
      <style>{GLASS_FOLDER_CSS}</style>

      <div
        className="gf-stage"
        style={{
          transform: `translateY(${STAGE_LIFT_OFFSET * scale}px) scale(${scale})`,
        }}
      >
        <div className="gf-tilt">
          {/* Ambient Glow / Floor Shadow */}
          <div className="gf-shadow" aria-hidden="true" />

          {/* Back Flap */}
          <div className="gf-back" style={{ clipPath: `path('${BACK_PATH}')` }} aria-hidden="true">
            {image ? (
              <img
                className="gf-art"
                src={image}
                alt=""
                width={STAGE_WIDTH + 24}
                height={STAGE_HEIGHT + 24}
                draggable={false}
              />
            ) : art !== 'none' ? (
              <ArtCanvas
                className="gf-art"
                art={art}
                seed={seed}
                w={STAGE_WIDTH + 24}
                h={STAGE_HEIGHT + 24}
                density={1.2}
                priority={0}
              />
            ) : null}
            <div className="gf-back-sheen" />
          </div>

          {/* Back Rim SVG */}
          <svg
            className="gf-rim gf-back-rim"
            viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
            aria-hidden="true"
          >
            <path d={BACK_PATH} />
          </svg>

          {/* ── Pocket Preview Cards (Layered physical document sheets) ── */}
          <div className="gf-pocket" aria-hidden="true">
            {files.map((file, idx) => {
              const isSingle = files.length === 1
              const cardClass = isSingle
                ? 'gf-pocket-card gf-pocket-card-single'
                : `gf-pocket-card gf-pocket-card-${idx}`

              return (
                <div
                  key={file.id || file.name}
                  className={cardClass}
                  style={{
                    '--card-accent': file.accentColor || accentColor,
                  } as React.CSSProperties}
                >
                  {/* Document Header Tab */}
                  <div className="gf-doc-header">
                    <div className="gf-doc-tab">
                      <span
                        className="gf-doc-dot"
                        style={{ backgroundColor: file.accentColor || accentColor }}
                      />
                      <span className="gf-doc-title">{file.name}</span>
                    </div>
                  </div>

                  {/* Document Body with Real Screenshot */}
                  <div className="gf-doc-body">
                    {file.image && (
                      <img
                        src={file.image}
                        alt=""
                        className="gf-pocket-thumb"
                        draggable={false}
                      />
                    )}
                    <div className="gf-pocket-scrim" />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Front Flap (Frosted Glass) */}
          <div className="gf-front" style={{ clipPath: `path('${FRONT_PATH}')` }}>
            <div className="gf-tint" aria-hidden="true" />
            <div className="gf-spec" aria-hidden="true" />

            <svg
              className="gf-rim gf-front-rim"
              viewBox={`0 0 ${STAGE_WIDTH} ${FRONT_HEIGHT}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`gf-rim-${id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
                  <stop offset="0.4" stopColor="#fff" stopOpacity="0.3" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              <path d={FRONT_PATH} stroke={`url(#gf-rim-${id})`} />
            </svg>

            {/* Hit button toggles folder open/close */}
            <button
              type="button"
              className="gf-hit"
              aria-expanded={isOpen}
              aria-label={`${isOpen ? 'Close' : 'Open'} ${label}, ${displayMeta}`}
              onClick={() => setOpen(!isOpen)}
            />

            {/* Folder Title and Meta Badge */}
            <div className="gf-label">
              <div className="flex items-center gap-2">
                {icon && <span className="text-primary">{icon}</span>}
                <span className="gf-title">{label}</span>
              </div>
              <span className="gf-meta" style={{ color: accentColor }}>
                {displayMeta}
              </span>
            </div>

            {/* Arrow / Open Affordance on Front Flap */}
            <div className="gf-open-affordance" aria-hidden="true">
              <ChevronRight className="h-4 w-4" />
            </div>
          </div>

          {/* Files Container */}
          <div
            ref={filesRef}
            className="gf-files"
            role="list"
            aria-label={`${label} projects`}
          >
            {visibleFiles.map((file, idx) => {
              const fileIndex = offset + idx
              const slot = fanSlot(idx, visibleFiles.length)
              const rnd = prng(hashString(file.name) + fileIndex)
              const jx = ((rnd() - 0.5) * 8).toFixed(2) + 'px'
              const jr = ((rnd() - 0.5) * 3).toFixed(2) + 'deg'
              const depth = visibleFiles.length - 1 - idx

              return (
                <div key={file.id || file.name} role="listitem" className="gf-sheet-slot">
                  <div
                    className="gf-sheet"
                    style={{
                      '--gf-slot': slot,
                      '--gf-depth': depth,
                      '--gf-jx': jx,
                      '--gf-jr': jr,
                      zIndex: idx + 1,
                    } as React.CSSProperties}
                    onClick={() => onFileSelect?.(file, fileIndex)}
                  >
                    {/* Project Thumbnail Image */}
                    {file.image && (
                      <img
                        className="gf-sheet-art"
                        src={file.image}
                        alt=""
                        width={SHEET_WIDTH}
                        height={SHEET_HEIGHT}
                        draggable={false}
                      />
                    )}

                    {/* Dark gradient scrim */}
                    <div className="gf-sheet-scrim" />

                    {/* Sheet Content Card */}
                    <div className="gf-sheet-content">
                      <div>
                        <div className="gf-sheet-header">
                          <span className="gf-sheet-name">{file.name}</span>
                          {file.meta && (
                            <span
                              className="gf-sheet-meta"
                              style={{ color: file.accentColor || accentColor }}
                            >
                              {file.meta}
                            </span>
                          )}
                        </div>

                        {file.description && (
                          <p className="gf-sheet-desc">{file.description}</p>
                        )}

                        {file.tags && file.tags.length > 0 && (
                          <div className="gf-sheet-tags">
                            {file.tags.slice(0, 3).map((t) => (
                              <span key={t} className="gf-sheet-tag">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Action Buttons: View Code | Live Demo | Case Study */}
                      <div className="gf-sheet-actions">
                        {file.github && (
                          <a
                            href={file.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gf-btn gf-btn-secondary"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`View Code for ${file.name}`}
                          >
                            <GithubIcon className="h-3 w-3" />
                            <span>Code</span>
                          </a>
                        )}

                        {file.demo && (
                          <a
                            href={file.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gf-btn gf-btn-secondary"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Live Demo for ${file.name}`}
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>Demo</span>
                          </a>
                        )}

                        {file.onCaseStudy && (
                          <button
                            type="button"
                            className="gf-btn gf-btn-primary ml-auto"
                            onClick={(e) => {
                              e.stopPropagation()
                              file.onCaseStudy?.()
                            }}
                            aria-label={`Open Case Study for ${file.name}`}
                          >
                            <BookOpen className="h-3 w-3" />
                            <span>Case Study</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

