'use client'

import React from 'react'
import { useTheme } from '@/components/portfolio/theme-context'

const STABLE_BACKGROUND_IMAGE = '/portfolio/background-frames/frame-01.webp'

/**
 * Stable 1-Image Fixed Background
 *
 * Reverts the scroll-driven frame sequencing to a single, high-performance,
 * stable liquid artwork background that stays fixed without scrolling changes.
 */
export function ScrollFrameBackground() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
      aria-hidden="true"
    >
      {/* ── Stable Background Image (Fixed, non-scrolling, high-performance) ── */}
      <img
        src={STABLE_BACKGROUND_IMAGE}
        alt="Cinematic Liquid Background"
        loading="eager"
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${isDark ? 'opacity-75' : 'opacity-55'
          }`}
        style={{
          filter: 'blur(6px)',
          transform: 'scale(1.04)', // Bleed 4% to prevent edge clipping during blur filter
        }}
      />

      {/* ── Subtle Background Tint Overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] transition-colors duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 36%, rgba(8, 8, 17, 0.15) 0%, rgba(8, 8, 17, 0.28) 100%)'
            : 'radial-gradient(circle at 50% 36%, rgba(247, 247, 241, 0.10) 0%, rgba(247, 247, 241, 0.18) 100%)',
        }}
      />
    </div>
  )
}

export const StableBackground = ScrollFrameBackground
