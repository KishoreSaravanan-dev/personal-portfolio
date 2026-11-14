'use client'

import SculptureHero from '@/components/ui/liquid-sculpture-hero'
import { useTheme } from '@/components/portfolio/theme-context'

export function LiquidBackground() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
      aria-hidden="true"
    >
      {/* ── Background Layer: Liquid Sculpture WebGL Canvas (z-index: 0) ── */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${isDark ? 'opacity-40' : 'opacity-25'}`}>
        <SculptureHero
          showNav={false}
          theme={theme}
          themeToggle={false}
          headline=""
          eyebrow=""
          body=""
          primaryCta={undefined}
          secondaryCta={undefined}
          backdropText=""
          interactive={false}
          ambient={true}
          ambientIntensity={0.35}
          particleDensity={0.35}
          intro={false}
          background={isDark ? '#080811' : '#F7F7F1'}
          darkBackground="#080811"
          showCredit={false}
          height="100%"
          fixedBackground
        />
      </div>

      {/* ── Background Tint / Blur Overlay (z-index: 1, pointer-events: none) ── */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] transition-all duration-500"
        style={{
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          background: isDark
            ? 'radial-gradient(circle at 50% 36%, rgba(8, 8, 17, 0.2) 0%, rgba(8, 8, 17, 0.65) 68%, #080811 100%)'
            : 'radial-gradient(circle at 50% 36%, rgba(247, 247, 241, 0.2) 0%, rgba(247, 247, 241, 0.65) 68%, #F7F7F1 100%)',
        }}
      />
    </div>
  )
}
