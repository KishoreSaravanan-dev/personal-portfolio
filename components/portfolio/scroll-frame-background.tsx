'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { useTheme } from '@/components/portfolio/theme-context'
import { BACKGROUND_FRAMES, BACKGROUND_FRAMES_COUNT, DEFAULT_FALLBACK_FRAME } from '@/lib/background-frames-manifest'

/**
 * 24-Frame Scroll-Driven Cinematic Background
 *
 * - Observes page vertical scroll progress (0..1)
 * - Maps scroll position deterministically to frames 0..23
 * - Renders onto a single hardware-accelerated canvas with zero DOM churn
 * - Pre-decodes frames progressively to eliminate flicker and blank flashes
 * - Gentle, consistent 6px blur with theme-specific contrast overlays
 * - Respects prefers-reduced-motion
 * - Strictly zero rotation, zero scale animation, zero camera movement, zero parallax
 */
export function ScrollFrameBackground() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(BACKGROUND_FRAMES_COUNT).fill(null))
  const loadedFlagsRef = useRef<boolean[]>(new Array(BACKGROUND_FRAMES_COUNT).fill(false))
  const currentRenderedIndexRef = useRef<number>(-1)
  const targetIndexRef = useRef<number>(0)
  const isReducedMotionRef = useRef<boolean>(false)
  const rafIdRef = useRef<number>(0)

  // Track initial frame load to avoid layout flash
  const [firstFrameLoaded, setFirstFrameLoaded] = useState(false)

  // Paint a specific frame onto canvas using aspect-ratio preserving cover math
  const paintFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const img = imagesRef.current[index]
    // If the requested frame is not yet decoded, keep the current frame on screen
    if (!img || !loadedFlagsRef.current[index]) {
      return
    }

    const cw = canvas.width
    const ch = canvas.height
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

    // Single drawImage call: perfectly centered, no transforms, no shifts
    ctx.drawImage(img, offX, offY, renderW, renderH)
    currentRenderedIndexRef.current = index
  }, [])

  // Resize canvas to match display viewport (with 1.5x cap on devicePixelRatio for mobile GPU efficiency)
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

      // Re-draw current frame immediately after resize
      const activeIdx = currentRenderedIndexRef.current >= 0 ? currentRenderedIndexRef.current : 0
      paintFrame(activeIdx)
    }
  }, [paintFrame])

  // Scroll listener: calculates progress & updates target frame
  const handleScroll = useCallback(() => {
    if (isReducedMotionRef.current) return

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
    const frameIndex = Math.min(BACKGROUND_FRAMES_COUNT - 1, Math.floor(progress * BACKGROUND_FRAMES_COUNT))

    if (targetIndexRef.current !== frameIndex) {
      targetIndexRef.current = frameIndex

      // Cancel any pending RAF tick and schedule next paint
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = 0
          paintFrame(targetIndexRef.current)
        })
      }
    }
  }, [paintFrame])

  // Initialize images & progressive predecoding
  useEffect(() => {
    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    isReducedMotionRef.current = mediaQuery.matches

    const onMotionPreferenceChange = (e: MediaQueryListEvent) => {
      isReducedMotionRef.current = e.matches
      if (e.matches) {
        targetIndexRef.current = 0
        paintFrame(0)
      }
    }
    mediaQuery.addEventListener('change', onMotionPreferenceChange)

    // Step A: Load Frame 0 immediately with highest priority
    const frame0 = new Image()
    frame0.src = BACKGROUND_FRAMES[0].src
    imagesRef.current[0] = frame0

    const decodeFrame0 = async () => {
      try {
        if ('decode' in frame0) {
          await frame0.decode()
        }
      } catch {
        // Fallback to onload if decode fails
      }
      loadedFlagsRef.current[0] = true
      setFirstFrameLoaded(true)
      handleResize()
      paintFrame(0)

      // Step B: Progressively pre-decode remaining 23 frames in batches of 4
      const loadRemaining = async () => {
        for (let i = 1; i < BACKGROUND_FRAMES_COUNT; i++) {
          const img = new Image()
          img.src = BACKGROUND_FRAMES[i].src
          imagesRef.current[i] = img

          try {
            if ('decode' in img) {
              await img.decode()
            }
          } catch {
            // Keep going if decoding fails on low memory
          }
          loadedFlagsRef.current[i] = true

          // If user scrolled to this frame while it was decoding, render it now
          if (targetIndexRef.current === i) {
            paintFrame(i)
          }

          // Small yield to main thread every 4 images
          if (i % 4 === 0) {
            await new Promise((r) => setTimeout(r, 16))
          }
        }
      }

      loadRemaining()
    }

    decodeFrame0()

    // Add passive window listeners
    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Run initial scroll check to sync on reload or deep-link navigation
    handleScroll()

    return () => {
      mediaQuery.removeEventListener('change', onMotionPreferenceChange)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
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

