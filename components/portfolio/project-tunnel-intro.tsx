'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useLoading } from './loading-context'

interface IntroProject {
  id: string
  title: string
  category: string
  image: string
  accent: string
  pos: {
    desktop: { x: number; y: number; rotate: number }
    mobile: { x: number; y: number; rotate: number }
  }
}

const INTRO_PROJECTS: IntroProject[] = [
  {
    id: 'neurotriage',
    title: 'NeuroTriage',
    category: 'AI Healthcare PWA',
    image: '/portfolio/projects/neurotriage-cover.webp',
    accent: '#22D3EE',
    pos: {
      desktop: { x: -360, y: -160, rotate: -6 },
      mobile: { x: -140, y: -210, rotate: -5 },
    },
  },
  {
    id: 'claimagent',
    title: 'ClaimAgent',
    category: 'Multi-Agent Pipeline',
    image: '/portfolio/projects/claimagent-cover.webp',
    accent: '#A78BFA',
    pos: {
      desktop: { x: 360, y: -160, rotate: 6 },
      mobile: { x: 140, y: -210, rotate: 5 },
    },
  },
  {
    id: 'vibework',
    title: 'VibeWork',
    category: 'Intelligent Workspace',
    image: '/portfolio/projects/vibework-cover.webp',
    accent: '#818CF8',
    pos: {
      desktop: { x: -390, y: 150, rotate: 4 },
      mobile: { x: -140, y: 220, rotate: 4 },
    },
  },
  {
    id: 'local-resume-checker',
    title: 'Local Resume Checker',
    category: 'On-Device ATS',
    image: '/portfolio/projects/local-resume-checker-cover.webp',
    accent: '#38BDF8',
    pos: {
      desktop: { x: 390, y: 150, rotate: -4 },
      mobile: { x: 140, y: 220, rotate: -4 },
    },
  },
  {
    id: 'agnis-capsule',
    title: "Agni's Capsule",
    category: 'Memory Vault',
    image: '/portfolio/projects/agnis-capsule-cover.webp',
    accent: '#F472B6',
    pos: {
      desktop: { x: 0, y: 240, rotate: 0 },
      mobile: { x: 0, y: 310, rotate: 0 },
    },
  },
]

export function ProjectTunnelIntro() {
  const { setIsLoaded } = useLoading()
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const closeIntro = useCallback(() => {
    setIsOpen(false)
    setIsLoaded(true)
    try {
      sessionStorage.setItem('kishore_dev_intro_seen', 'true')
    } catch {
      // Ignore in private browsing
    }
  }, [setIsLoaded])

  useEffect(() => {
    setMounted(true)
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })

    try {
      const hasSeen = sessionStorage.getItem('kishore_dev_intro_seen')
      if (prefersReducedMotion || hasSeen) {
        // Reduced motion or already seen this session: bypass immediately
        setIsLoaded(true)
        setIsOpen(false)
      } else {
        setIsOpen(true)
      }
    } catch {
      setIsLoaded(true)
    }

    const handleReplay = () => {
      setIsOpen(true)
    }
    window.addEventListener('replay-tunnel-intro', handleReplay)

    return () => {
      window.removeEventListener('resize', checkMobile)
      window.removeEventListener('replay-tunnel-intro', handleReplay)
    }
  }, [prefersReducedMotion, setIsLoaded])

  // Auto-complete after ~3.5s duration
  useEffect(() => {
    if (!isOpen) return
    const timer = setTimeout(() => {
      closeIntro()
    }, 3600)
    return () => clearTimeout(timer)
  }, [isOpen, closeIntro])

  // Escape key listener for fast dismissal
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeIntro()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, closeIntro])

  if (!mounted) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#080811]"
          style={{ perspective: '1200px' }}
        >
          {/* Ambient Lighting & Rings */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/20 via-purple-500/10 to-secondary/20 blur-[130px]" />
            <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/25 opacity-25" />
            <div className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/15 opacity-20" />
          </div>

          {/* Top Bar: Branded Mark & Skip Intro Button */}
          <div className="absolute left-6 right-6 top-6 z-30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-primary/30 bg-[#16172a] font-display text-xs font-bold text-primary shadow-inner">
                KS
              </span>
              <span className="font-brand text-sm font-black tracking-wider uppercase text-foreground">
                KISHORE<span className="text-secondary">.DEV</span>
              </span>
            </div>

            <button
              type="button"
              onClick={closeIntro}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-foreground backdrop-blur-md transition-all hover:border-primary/50 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary outline-none"
              aria-label="Skip Introduction"
            >
              <span>Skip Intro</span>
              <X className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          </div>

          {/* Central Branded Composition */}
          <div className="relative flex h-full w-full items-center justify-center">
            {/* Surrounding Featured Project Cards in the Scene */}
            {INTRO_PROJECTS.map((proj, idx) => {
              const coords = isMobile ? proj.pos.mobile : proj.pos.desktop

              return (
                <motion.div
                  key={proj.id}
                  initial={{
                    x: coords.x * 1.5,
                    y: coords.y * 1.5,
                    scale: 0.6,
                    opacity: 0,
                    rotate: coords.rotate * 1.5,
                  }}
                  animate={{
                    x: coords.x,
                    y: coords.y,
                    scale: isMobile ? 0.8 : 1,
                    opacity: 1,
                    rotate: coords.rotate,
                  }}
                  transition={{
                    duration: 1.1,
                    delay: 0.15 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="pointer-events-none absolute w-56 sm:w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#0c0d18]/90 p-2.5 shadow-2xl backdrop-blur-xl"
                  style={{
                    boxShadow: `0 16px 40px -10px ${proj.accent}30`,
                  }}
                >
                  <div className="relative h-28 sm:h-32 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080811]">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      sizes="256px"
                      className="object-cover object-top"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d18] via-transparent to-transparent opacity-85" />
                    <div className="absolute left-2 top-2">
                      <span
                        className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider backdrop-blur-md"
                        style={{
                          backgroundColor: `${proj.accent}25`,
                          color: proj.accent,
                          border: `1px solid ${proj.accent}50`,
                        }}
                      >
                        {proj.category}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 px-1 pb-0.5 flex items-center justify-between">
                    <h4 className="font-display text-xs sm:text-sm font-bold text-foreground">
                      {proj.title}
                    </h4>
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: proj.accent }}
                    />
                  </div>
                </motion.div>
              )
            })}

            {/* Central KS Badge & Title */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 flex flex-col items-center text-center px-4"
            >
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-3xl border border-primary/40 bg-[#16172a]/90 shadow-[0_0_50px_rgba(167,139,250,0.35)] backdrop-blur-xl">
                <span className="font-display text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary via-purple-300 to-secondary">
                  KS
                </span>
              </div>
              <h1 className="mt-5 font-brand text-2xl sm:text-3xl font-extrabold tracking-wide uppercase text-foreground">
                KISHORE SARAVANAN
              </h1>
              <p className="mt-1.5 font-body text-xs sm:text-sm font-semibold uppercase tracking-widest text-secondary">
                Full Stack Developer · AI Engineer
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-muted-foreground backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-secondary" />
                <span>Featured Systems &amp; Platforms</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
