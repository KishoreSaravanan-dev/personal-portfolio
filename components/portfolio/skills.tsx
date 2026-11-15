'use client'

/**
 * Skills Section — Cards Stack Integration
 *
 * Implements 21st.dev Cards Stack by Systaliko UI / YoucefBnm
 * Reference: https://21st.dev/@youcefbnm/components/cards-stack
 * License: MIT
 *
 * Stabilized implementation:
 * - Constant, non-collapsing card layout dimensions (zero height changes)
 * - CSS visibility/opacity preservation for stacked layers without layout shift
 * - RAF-throttled scroll tracking with state-change hysteresis
 * - Opaque non-ghosting backdrops with single stable glass highlight
 * - No nested backdrop blur in skill chips for 60/120fps hardware acceleration
 */

import React, { useState, useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { ContainerScroll, CardSticky } from '@/components/blocks/cards-stack'
import { cn } from '@/lib/utils'

interface SkillCategory {
  id: string
  number: string
  title: string
  subtitle: string
  eyebrow: string
  accent: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  description: string
  skills: { name: string }[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend Architecture',
    subtitle: 'Interfaces & Responsive Systems',
    eyebrow: '01 · CLIENT ARCHITECTURE',
    accent: '#A78BFA', // Violet
    icon: Code2,
    description:
      'Engineering responsive, accessible, and high-performance client applications with modern component patterns and reactive state architecture.',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend Systems',
    subtitle: 'APIs & Microservices',
    eyebrow: '02 · SERVER & BACKEND SERVICES',
    accent: '#22D3EE', // Cyan
    icon: Server,
    description:
      'Designing reliable server architecture, high-concurrency REST endpoints in FastAPI and Node.js, and structured backend validations.',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'FastAPI' },
      { name: '.NET Core' },
      { name: 'REST APIs' },
    ],
  },
  {
    id: 'database',
    number: '03',
    title: 'Programming & Databases',
    subtitle: 'Data & Algorithmic Foundations',
    eyebrow: '03 · DATA & ALGORITHMIC FOUNDATIONS',
    accent: '#F59E0B', // Amber
    icon: Database,
    description:
      'Developing core programmatic workflows in Python, designing relational schemas, writing optimized SQL queries, and managing ACID transactions.',
    skills: [
      { name: 'Python' },
      { name: 'Java Basics' },
      { name: 'SQL' },
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
    ],
  },
  {
    id: 'ai-ml',
    number: '04',
    title: 'AI & Machine Learning',
    subtitle: 'Applied Intelligence & Local Models',
    eyebrow: '04 · APPLIED INTELLIGENCE',
    accent: '#EC4899', // Pink
    icon: BrainCircuit,
    description:
      'Implementing practical AI workflows: prompt engineering, on-device small language models, multi-agent evaluation orchestrations, and data processing.',
    skills: [
      { name: 'Generative AI' },
      { name: 'LLMs' },
      { name: 'Pandas' },
      { name: 'NumPy' },
      { name: 'Scikit-learn' },
    ],
  },
  {
    id: 'devtools',
    number: '05',
    title: 'Developer Tools',
    subtitle: 'DevOps & Tooling Ecosystem',
    eyebrow: '05 · WORKFLOW & COLLABORATION',
    accent: '#3B82F6', // Blue
    icon: Wrench,
    description:
      'Streamlining team delivery through automated Git version control, GitHub Actions CI/CD pipelines, containerization, and automated API testing.',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'GitLab' },
      { name: 'CI/CD' },
      { name: 'Postman' },
      { name: 'Figma' },
      { name: 'Linux' },
    ],
  },
]

export function Skills() {
  const reduceMotion = useReducedMotion()
  const [activeCardIndex, setActiveCardIndex] = useState(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  // RAF-throttled scroll tracking: stable, high-performance, and reflow-free
  useEffect(() => {
    if (reduceMotion) return

    let rafId: number | null = null

    const updateActiveCard = () => {
      const isMobile = window.innerWidth < 640
      const baseTop = isMobile ? 82 : 96
      const incrementY = isMobile ? 14 : 20
      let currentActive = 0

      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const stickyTarget = baseTop + i * incrementY
        const rect = el.getBoundingClientRect()
        // If this card has arrived at its sticky resting position (with 10px hysteresis threshold)
        if (rect.top <= stickyTarget + 10) {
          currentActive = i
        }
      }

      setActiveCardIndex((prev) => (prev !== currentActive ? currentActive : prev))
      rafId = null
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActiveCard)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    updateActiveCard()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [reduceMotion])

  return (
    <Section id="skills" className="relative py-20" aria-label="Skills and Technical Stack">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/4 top-1/3 h-[32rem] w-[32rem] rounded-full bg-primary/5 blur-[130px]" />
        <div className="absolute right-1/4 bottom-1/3 h-[32rem] w-[32rem] rounded-full bg-secondary/5 blur-[130px]" />
      </div>

      {/* Section Header */}
      <div className="relative z-10 mb-12">
        <SectionHeader
          label="Technical Stack"
          title={
            <>
              Engineering with{' '}
              <span className="font-editorial italic font-normal text-gradient">Precision &amp; Scale</span>
            </>
          }
          description="Technologies and tools I use to build modern applications."
        />
      </div>

      {/* ── 21st.dev ContainerScroll: Exact Cards Stack Stacking Architecture ── */}
      <ContainerScroll className="relative z-10 mx-auto max-w-4xl space-y-12 pb-16 sm:space-y-16 sm:pb-24">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = category.icon
          const isStackedBehind = !reduceMotion && idx < activeCardIndex

          // Exact incremental geometry:
          // Desktop baseTop = 96px (clears floating navbar with buffer), incrementY = 20px
          // Mobile baseTop = 82px (clears mobile navbar with buffer), incrementY = 14px
          const stickyTopDesktop = 96 + idx * 20
          const stickyTopMobile = 82 + idx * 14

          return (
            <CardSticky
              key={category.id}
              ref={(el) => {
                cardRefs.current[idx] = el
              }}
              index={idx + 1}
              incrementY={20}
              incrementZ={10}
              baseTop={96}
              reduceMotion={Boolean(reduceMotion)}
              style={{
                top: reduceMotion
                  ? undefined
                  : `clamp(${stickyTopMobile}px, 8.5vw, ${stickyTopDesktop}px)`,
                zIndex: reduceMotion ? undefined : (idx + 1) * 10,
              }}
              className="w-full"
            >
              {/* Solid Non-Ghosting Card Surface with Invariant Layout Dimensions */}
              <div
                className={cn(
                  'relative w-full overflow-hidden rounded-3xl',
                  'min-h-[380px] sm:min-h-[360px] p-6 sm:p-9',
                  'border shadow-2xl',
                  // 100% Opaque surface: completely eliminates underlying text ghosting
                  'bg-[#0d0f22] dark:bg-[#0c0d1c] light:bg-white',
                  'border-white/12 dark:border-white/12 light:border-slate-200/90',
                  'shadow-[0_24px_50px_-12px_rgba(0,0,0,0.92)] dark:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.95)] light:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.08)]'
                )}
              >
                {/* Top ambient highlight line */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Corner category ambient glow */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl opacity-20"
                  style={{ backgroundColor: category.accent }}
                />

                <div className="relative flex flex-col justify-between gap-6">
                  {/* Header Strip: Number, Icon, Title, and Technology Count Badge (Always visible on all stacked cards) */}
                  <div className="flex flex-col gap-3 border-b border-border/40 pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3.5">
                      {/* Category Number & Icon Pill */}
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/5 dark:bg-white/5 light:bg-slate-100 shadow-inner"
                        style={{ color: category.accent }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="font-brand text-xs font-black tracking-widest"
                            style={{ color: category.accent }}
                          >
                            CARD {category.number}
                          </span>
                          <span className="text-muted-foreground/40">·</span>
                          <span className="font-brand text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                            {category.eyebrow}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                          {category.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className="inline-flex self-start items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider sm:self-center"
                      style={{
                        backgroundColor: `${category.accent}15`,
                        color: category.accent,
                        border: `1px solid ${category.accent}35`,
                      }}
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{category.skills.length} Technologies</span>
                    </span>
                  </div>

                  {/* Body Content: DOM elements ALWAYS preserved to eliminate layout shifts and height jumping.
                      When stacked behind, smooth CSS opacity + visibility transition hides text without reflow. */}
                  <div
                    className={cn(
                      'flex flex-col gap-6 transition-opacity duration-200 ease-out',
                      isStackedBehind
                        ? 'opacity-0 invisible pointer-events-none'
                        : 'opacity-100 visible pointer-events-auto'
                    )}
                    aria-hidden={isStackedBehind}
                  >
                    {/* Concise Description */}
                    <p className="font-body text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>

                    {/* Technology Chips: Clean GPU-accelerated chips without heavy nested backdrop filters */}
                    <div>
                      <h4 className="mb-3 font-brand text-xs font-bold uppercase tracking-wider text-foreground/80">
                        Verified Competencies
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {category.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="group inline-flex items-center gap-2 rounded-2xl border border-white/10 dark:border-white/10 light:border-slate-200 bg-white/5 dark:bg-white/5 light:bg-slate-100 px-4 py-2 font-body text-xs sm:text-sm font-semibold text-foreground shadow-sm transition-all hover:border-primary/50"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 transition-transform group-hover:scale-110"
                              style={{ color: category.accent }}
                            />
                            <span>{skill.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardSticky>
          )
        })}
      </ContainerScroll>
    </Section>
  )
}
