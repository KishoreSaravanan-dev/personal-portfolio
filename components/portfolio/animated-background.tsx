'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLoading } from './loading-context'

export function AnimatedBackground() {
  const [mounted, setMounted] = useState(false)
  const { isLoaded } = useLoading()
  const cursorLightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Cursor-following radial light (uses CSS vars + RAF for perf)
  useEffect(() => {
    if (!isLoaded) return
    const el = cursorLightRef.current
    if (!el) return

    let raf = 0
    let cx = window.innerWidth / 2
    let cy = window.innerHeight / 2
    let tcx = cx
    let tcy = cy

    const onMove = (e: MouseEvent) => {
      tcx = e.clientX
      tcy = e.clientY
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      // Spring-like interpolation toward target
      cx = lerp(cx, tcx, 0.08)
      cy = lerp(cy, tcy, 0.08)
      el.style.setProperty('--cx', `${cx}px`)
      el.style.setProperty('--cy', `${cy}px`)
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [isLoaded])

  // Generate deterministic particles to avoid hydration mismatch
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    left: `${(i * 17) % 100}%`,
    top: `${(i * 23) % 100}%`,
    duration: 15 + (i % 15),
    delay: (i % 10) * 0.5,
    size: 2 + (i % 4),
  }))

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {/* Subtle supplementary ambient glow (low-opacity, allows WebGL sculpture to shine through) */}
      <div
        className="aurora-blob absolute -top-40 -left-20 h-[38rem] w-[38rem] rounded-full bg-primary/10 blur-[130px] opacity-30"
        style={{ animationDuration: '25s' }}
      />
      <div
        className="aurora-blob absolute top-1/3 -right-24 h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-[130px] opacity-30"
        style={{ animationDelay: '-10s', animationDuration: '30s' }}
      />
      <div
        className="aurora-blob absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-primary/8 blur-[130px] opacity-25"
        style={{ animationDelay: '-15s', animationDuration: '28s' }}
      />

      {/* Cursor radial light — very subtle, follows pointer */}
      {isLoaded && (
        <div
          ref={cursorLightRef}
          className="cursor-light"
        />
      )}

      {/* Particles Layer */}
      {mounted && isLoaded && (
        <div className="absolute inset-0 opacity-40">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: 0, opacity: 0 }}
              animate={{
                y: -500,
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'linear',
              }}
              className="absolute rounded-full bg-primary shadow-[0_0_8px_rgba(var(--primary),0.8)]"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
            />
          ))}
        </div>
      )}

      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,var(--background)_100%)]" />
    </div>
  )
}
