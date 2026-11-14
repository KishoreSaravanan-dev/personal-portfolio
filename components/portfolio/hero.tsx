'use client'

import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { ArrowUpRight, Download, Code2, BrainCircuit, GraduationCap } from 'lucide-react'
import { TypingRole } from './typing-role'
import { useLoading } from './loading-context'
import { useEffect, useState } from 'react'
import { portfolio } from '@/lib/portfolio-data'
import { GithubIcon } from '@/components/ui/icons'

export function Hero() {
  const { isLoaded } = useLoading()
  const [mounted, setMounted] = useState(false)
  const [headingFinished, setHeadingFinished] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  const isVisible = isLoaded || mounted

  // Subtle mouse parallax for profile portrait
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window === 'undefined' || reduceMotion) return
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    const x = (clientX / innerWidth - 0.5) * 16
    const y = (clientY / innerHeight - 0.5) * 16
    mouseX.set(x)
    mouseY.set(y)
  }

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 24 })

  useEffect(() => {
    if (isLoaded) {
      const t = setTimeout(() => setHeadingFinished(true), 600)
      return () => clearTimeout(t)
    }
  }, [isLoaded])

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative mx-auto w-[min(92%,76rem)] pt-32 pb-16 sm:pt-40 lg:pt-44"
      aria-label="Hero Introduction"
    >
      {/* Decorative subtle hero background overlay */}
      <div className="pointer-events-none absolute -top-16 left-1/2 -z-10 h-[520px] w-full max-w-5xl -translate-x-1/2 overflow-hidden opacity-20 blur-2xl">
        <Image
          src="/portfolio/backgrounds/creative-tech-hero.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover object-center"
        />
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        {/* Left: Headline, Value Prop & Recruiter Highlights */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 py-1.5 font-brand text-[11px] sm:text-xs font-bold uppercase tracking-wider text-foreground backdrop-blur-md shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
            </span>
            <span>{portfolio.availability} · Software Development &amp; AI</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[4.1rem] leading-[1.08]"
            aria-label="Hi, I'm Kishore S."
          >
            Hi, I&apos;m <span className="text-gradient font-brand font-black uppercase tracking-wide">KISHORE S</span>.
          </motion.h1>

          {/* Supporting Statement with Bilderberg Editorial Accent */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-3 font-display text-xl font-medium tracking-tight text-foreground/90 sm:text-2xl lg:text-3xl"
          >
            Full Stack Developer building <span className="font-editorial italic font-normal text-foreground">practical AI</span>{' '}applications &amp; scalable systems.
          </motion.h2>

          {/* Animated Role Switcher */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={headingFinished ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-3 flex min-h-[1.75rem] items-center gap-2 font-display text-base font-semibold sm:text-lg"
          >
            <span className="text-muted-foreground">Engineering focus:</span>
            {headingFinished && <TypingRole roles={portfolio.roles} />}
          </motion.div>

          {/* Value Proposition Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            I turn complex engineering challenges into practical, production-ready software—combining modern React and Next.js frontends with robust FastAPI/Node.js backends and offline-first AI solutions.
          </motion.p>

          {/* Recruiter Quick Snapshot Badges (Liquid Glass) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start"
          >
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-md shadow-sm">
              <Code2 className="h-3.5 w-3.5 text-primary" />
              <span>Full Stack Development (React, FastAPI)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-md shadow-sm">
              <BrainCircuit className="h-3.5 w-3.5 text-secondary" />
              <span>Applied AI &amp; Local LLMs</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-md shadow-sm">
              <GraduationCap className="h-3.5 w-3.5 text-primary" />
              <span>B.E. CSE @ Agni College (2027)</span>
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-8 flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:items-center"
          >
            {/* Explore Projects */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04, y: -2, boxShadow: '0 12px 25px -4px var(--glass-shadow)' }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            {/* Download Resume */}
            <motion.a
              href={portfolio.resumeUrl}
              download="Kishore_S_Resume.pdf"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="liquid-glass-button inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Download className="h-4 w-4 text-primary" />
              <span>Download Resume</span>
            </motion.a>

            {/* GitHub */}
            <motion.a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="liquid-glass-button inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right: Transparent Hero Portrait (No frame, natural transparent cutout with gentle vertical float) */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: smoothX, y: smoothY }}
            className="relative flex flex-col items-center justify-center"
          >
            {/* Ambient Back Glow (Violet & Cyan in Dark, Mint & Forest in Light) */}
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/25 via-secondary/15 to-primary/20 opacity-70 blur-3xl" />

            {/* Floating Portrait Container */}
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative flex items-center justify-center"
            >
              <Image
                src="/portfolio/brand/kishore-hero.png"
                alt="Kishore S - Confident Young Man in Suit"
                width={480}
                height={580}
                priority
                unoptimized
                className="h-[380px] sm:h-[450px] lg:h-[500px] w-auto object-contain object-bottom drop-shadow-[0_24px_48px_var(--glass-shadow)]"
              />

              {/* Liquid-Glass Badge: Looking forward to work with You */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -bottom-2 -left-2 sm:-left-6 rounded-2xl liquid-glass-surface px-4 py-2.5 shadow-xl sm:px-5 sm:py-3 z-10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                  </span>
                  <p className="text-xs sm:text-sm font-bold tracking-tight text-foreground font-body">
                    Looking forward to work with You
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
