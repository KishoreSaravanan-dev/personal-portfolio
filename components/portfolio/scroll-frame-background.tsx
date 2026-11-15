'use client'

import React from 'react'
import { useTheme } from '@/components/portfolio/theme-context'

const DARK_BACKGROUND_VIDEO = '/portfolio/Test2.mp4'
const LIGHT_BACKGROUND_VIDEO = '/portfolio/Test3.mp4'

/**
 * Theme-Aware Stable Video Background
 *
 * - Dark theme (default): /portfolio/Test6.mp4
 * - Light theme:          /portfolio/Test3.mp4
 *
 * Fixed in background with smooth loop, autoPlay, muted, and playsInline.
 */
export function ScrollFrameBackground() {
  const { theme } = useTheme()
  // Default theme is dark
  const isDark = theme !== 'light'
  const backgroundVideo = isDark ? DARK_BACKGROUND_VIDEO : LIGHT_BACKGROUND_VIDEO

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
      aria-hidden="true"
    >
      {/* ── Background Video (Fixed, continuous loop, muted) ── */}
      <video
        key={backgroundVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
          isDark ? 'opacity-75' : 'opacity-55'
        }`}
        style={{
          filter: 'blur(6px)',
          transform: 'scale(1.04)', // Bleed 4% to prevent edge clipping during blur filter
        }}
      >
        <source src={backgroundVideo} type="video/mp4" />
      </video>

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
