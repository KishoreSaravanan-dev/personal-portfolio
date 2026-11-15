'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { useTheme } from '@/components/portfolio/theme-context'
import {
  BACKGROUND_FRAMES,
  BACKGROUND_FRAMES_COUNT,
  DEFAULT_FALLBACK_FRAME,
} from '@/lib/background-frames-manifest'

/**
 * 24-Frame Scroll-Driven Cinematic Background
 *
 * - Observes page vertical scroll progress (0..1)
 * - Advances cleanly through all 24 frames according to real page scroll
 * - Pre-loads all 24 frames in parallel with fallback to nearest loaded frame
 * - Coordinates redraws via requestAnimationFrame with zero layout thrashing
 * - Dev indicator displays: BG 01/24 · Scroll 0% -> BG 13/24 · Scroll 50% -> BG 24/24 · Scroll 100%
 * - Theme-tuned opacities:
 *     Dark:  Image 0.75, Tint 0.22, Blur 6px
 *     Light: Image 0.55, Tint 0.14, Blur 6px
 */
export function ScrollFrameBackground() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const loadedIndicesRef = useRef<Set<number>>(new Set())
  const currentRenderedIndexRef = useRef<number>(-1)
  const targetIndexRef = useRef<number>(0)
  const rafIdRef = useRef<number>(0)

  // Track initial frame load to smoothly fade in the canvas
  const [firstFrameLoaded, setFirstFrameLoaded] = useState(false)
  // Dev mode indicator state (BG 01/24 · Scroll 0%)
  const [debugInfo, setDebugInfo] = useState({ frame: 1, percent: 0 })

  // Resolve the nearest loaded frame index to avoid blank frames
  const getBestAvailableFrameIndex = useCallback((desiredIndex: number): number => {
    const loaded = loadedIndicesRef.current
    if (loaded.has(desiredIndex)) return desiredIndex
    if (loaded.size === 0) return -1

    let bestIndex = -1
    let bestDist = 999
    for (const idx of loaded) {
      const dist = Math.abs(idx - desiredIndex)
      if (dist < bestDist) {
        bestDist = dist
        bestIndex = idx
      }
    }
    return bestIndex
  }, [])

  // Paint a specific frame onto canvas using aspect-ratio preserving cover math
  const paintFrame = useCallback(
    (desiredIndex: number) => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d', { alpha: false })
      if (!ctx) return

      const frameToDraw = getBestAvailableFrameIndex(desiredIndex)
      if (frameToDraw < 0) return

      const img = imagesRef.current[frameToDraw]
      if (!img || !img.complete || img.naturalWidth === 0) return

      const cw = canvas.width
      const ch = canvas.height
      if (cw === 0 || ch === 0) return

      const nw = img.naturalWidth || 1920
      const nh = img.naturalHeight || 1080

      const imgRatio = nw / nh
      const canvasRatio = cw / ch

      let renderW = cw
      let renderH = ch
      let offX = 0
      let offY = 0

      if (canvasRatio > imgRatio) {
        renderH = cw / imgRatio
        offY = (ch - renderH) / 2
      } else {
        renderW = ch * imgRatio
        offX = (cw - renderW) / 2
      }

      ctx.drawImage(img, offX, offY, renderW, renderH)
      currentRenderedIndexRef.current = frameToDraw
    },
    [getBestAvailableFrameIndex]
  )

  // Schedule paint via requestAnimationFrame
  const schedulePaint = useCallback(
    (frameIdx: number) => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
      }
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = 0
        paintFrame(frameIdx)
      })
    },
    [paintFrame]
  )

  // Resize canvas to match display viewport
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const w = window.innerWidth
    const h = window.innerHeight

    const targetWidth = Math.round(w * dpr)
    const targetHeight = Math.round(h * dpr)

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth
      canvas.height = targetHeight
      paintFrame(targetIndexRef.current)
    }
  }, [paintFrame])

  // Scroll listener: exact 0-23 frame progression
  const handleScroll = useCallback(() => {
    const root = document.documentElement
    const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight)
    const progress = maxScroll === 0 ? 0 : Math.max(0, Math.min(1, window.scrollY / maxScroll))
    const frameIndex = Math.min(BACKGROUND_FRAMES_COUNT - 1, Math.floor(progress * BACKGROUND_FRAMES_COUNT))

    targetIndexRef.current = frameIndex
    schedulePaint(frameIndex)

    const pct = Math.round(progress * 100)
    setDebugInfo((prev) => {
      if (prev.frame === frameIndex + 1 && prev.percent === pct) return prev
      return { frame: frameIndex + 1, percent: pct }
    })
  }, [schedulePaint])

  // Initialize and preload all 24 frames
  useEffect(() => {
    let unmounted = false

    handleResize()

    BACKGROUND_FRAMES.forEach((frameMeta, i) => {
      const img = new Image()
      img.onload = () => {
        if (unmounted) return
        loadedIndicesRef.current.add(i)

        if (i === 0) {
          setFirstFrameLoaded(true)
        }

        // Redraw if this is the target or if nothing has rendered yet
        if (targetIndexRef.current === i || currentRenderedIndexRef.current === -1) {
          paintFrame(targetIndexRef.current)
        }
      }
      img.onerror = () => {
        console.warn(`[ScrollFrameBackground] Failed to load frame ${i}: ${frameMeta.src}`)
      }
      img.src = frameMeta.src
      imagesRef.current[i] = img

      // Handle already-cached images
      if (img.complete && img.naturalWidth > 0) {
        loadedIndicesRef.current.add(i)
        if (i === 0) setFirstFrameLoaded(true)
      }
    })

    // Listen to scroll and resize
    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })

    const resizeObserver = new ResizeObserver(() => {
      handleScroll()
    })
    resizeObserver.observe(document.documentElement)

    // Initial triggers
    handleScroll()
    const t1 = setTimeout(handleScroll, 150)
    const t2 = setTimeout(handleScroll, 500)

    return () => {
      unmounted = true
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      resizeObserver.disconnect()
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
      }
    }
  }, [handleResize, handleScroll, paintFrame])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
      aria-hidden="true"
    >
      {/* ── 1. Scroll-Driven 24-Frame Canvas (Hardware-accelerated single surface) ── */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          firstFrameLoaded ? (isDark ? 'opacity-75' : 'opacity-55') : 'opacity-0'
        }`}
        style={{
          filter: 'blur(6px)',
          transform: 'scale(1.04)', // Bleed 4% to prevent edge clipping during blur filter
          willChange: 'filter',
        }}
      />

      {/* Static Fallback for SSR / Pre-Hydration */}
      {!firstFrameLoaded && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url(${DEFAULT_FALLBACK_FRAME})`,
            filter: 'blur(6px)',
            transform: 'scale(1.04)',
            opacity: isDark ? 0.65 : 0.45,
          }}
        />
      )}

      {/* ── 2. Subtle Background Tint Overlay (Calibrated per Task 5) ── */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] transition-colors duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 36%, rgba(8, 8, 17, 0.15) 0%, rgba(8, 8, 17, 0.28) 100%)'
            : 'radial-gradient(circle at 50% 36%, rgba(247, 247, 241, 0.10) 0%, rgba(247, 247, 241, 0.18) 100%)',
        }}
      />

      {/* ── 3. Temporary Development Scroll Indicator (Task 4 D) ── */}
      <div
        className="pointer-events-none fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full border border-primary/30 bg-[#111122]/90 px-3.5 py-1.5 font-mono text-xs font-semibold text-primary shadow-xl backdrop-blur-md"
        aria-hidden="true"
      >
        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>
          BG {String(debugInfo.frame).padStart(2, '0')}/24 · Scroll {debugInfo.percent}%
        </span>
      </div>
    </div>
  )
}
