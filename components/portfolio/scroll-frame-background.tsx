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
 * - Uses exact 0-23 frame index based on window.scrollY and document.documentElement.scrollHeight
 * - Pre-loads all 24 frames in parallel with decode support and nearest-frame fallback
 * - Clears canvas before drawing each frame
 * - Coordinates redraws via requestAnimationFrame with zero React rerenders on scroll
 * - Gentle, consistent 6px blur with theme-specific contrast overlays
 * - Strictly zero rotation, zero scale animation, zero camera movement, zero parallax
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

  // Resolve the nearest loaded frame index to avoid freezing if a frame is pending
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
      if (!img || img.naturalWidth === 0) return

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

      // Step 4: Clear canvas before drawing next frame
      ctx.clearRect(0, 0, cw, ch)
      // Single drawImage call: centered, aspect cover, no transforms
      ctx.drawImage(img, offX, offY, renderW, renderH)
      currentRenderedIndexRef.current = frameToDraw
    },
    [getBestAvailableFrameIndex]
  )

  // Schedule a paint tick via requestAnimationFrame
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

      // Re-draw active frame immediately after resize
      paintFrame(targetIndexRef.current)
    }
  }, [paintFrame])

  // Scroll listener: calculates progress & updates target frame
  const handleScroll = useCallback(() => {
    // Step 3: Exact 0-23 frame index calculation
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll))
    const frameIndex = Math.min(BACKGROUND_FRAMES_COUNT - 1, Math.floor(progress * BACKGROUND_FRAMES_COUNT))

    targetIndexRef.current = frameIndex
    schedulePaint(frameIndex)
  }, [schedulePaint])

  // Initialize all 24 frames in parallel
  useEffect(() => {
    let unmounted = false

    // Initialize canvas dimensions
    handleResize()

    // Preload all 24 frames simultaneously
    BACKGROUND_FRAMES.forEach((frameMeta, i) => {
      const img = new Image()
      img.src = frameMeta.src
      imagesRef.current[i] = img

      const onImageReady = () => {
        if (unmounted) return
        loadedIndicesRef.current.add(i)

        if (i === 0) {
          setFirstFrameLoaded(true)
        }

        // If newly loaded frame is target or closer to target, redraw
        const target = targetIndexRef.current
        const current = currentRenderedIndexRef.current
        const currentDist = current >= 0 ? Math.abs(current - target) : 999
        const newDist = Math.abs(i - target)

        if (newDist < currentDist || current === -1) {
          paintFrame(target)
        }
      }

      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(onImageReady)
          .catch(() => {
            if (img.complete && img.naturalWidth > 0) {
              onImageReady()
            } else {
              img.onload = onImageReady
            }
          })
      } else {
        img.onload = onImageReady
      }
    })

    // Listen to scroll and resize
    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Observer to recalculate scroll bounds when page height expands
    const resizeObserver = new ResizeObserver(() => {
      handleScroll()
    })
    resizeObserver.observe(document.documentElement)

    // Initial sync
    handleScroll()

    return () => {
      unmounted = true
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
          firstFrameLoaded ? (isDark ? 'opacity-55' : 'opacity-40') : 'opacity-0'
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
            opacity: isDark ? 0.35 : 0.25,
          }}
        />
      )}

      {/* ── 2. Background Tint & Contrast Overlay (Consistent across all frames) ── */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] transition-colors duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 36%, rgba(8, 8, 17, 0.25) 0%, rgba(8, 8, 17, 0.65) 68%, #080811 100%)'
            : 'radial-gradient(circle at 50% 36%, rgba(247, 247, 241, 0.35) 0%, rgba(247, 247, 241, 0.75) 68%, #F7F7F1 100%)',
        }}
      />
    </div>
  )
}
