'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Globe,
  X,
  CheckCircle2,
  ExternalLink,
  Layers,
  AlertCircle,
  Cpu,
} from 'lucide-react'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { type ProjectItem } from '@/lib/portfolio-data'
import { GithubIcon } from '@/components/ui/icons'
import { ProjectExplorer } from '@/components/portfolio/project-explorer'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  // Accessible Escape key listener & focus management
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null)
      }
    },
    [selectedProject]
  )

  useEffect(() => {
    if (selectedProject) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
      // Auto-focus close button when modal opens
      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 50)
    } else {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      // Restore focus to original trigger if available
      if (triggerRef.current) {
        triggerRef.current.focus()
        triggerRef.current = null
      }
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProject, handleKeyDown])

  return (
    <Section id="projects" className="relative py-20" aria-label="Projects and Applications">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-20 top-1/3 h-[36rem] w-[36rem] rounded-full bg-primary/5 blur-[140px]" />
        <div className="absolute -right-20 bottom-1/3 h-[32rem] w-[32rem] rounded-full bg-secondary/5 blur-[130px]" />
      </div>

      {/* Header */}
      <div className="relative z-10 mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          label="Portfolio Archive"
          title={
            <>
              Projects &amp;{' '}
              <span className="font-editorial italic font-normal text-gradient">Applications</span>
            </>
          }
          description="Explore the applications, intelligent systems, and developer tools I've built."
          className="mb-0"
        />
        <a
          href="https://github.com/Kishore-Procode"
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-primary outline-none"
        >
          <GithubIcon className="h-4 w-4" />
          <span>Explore All Repositories</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
        </a>
      </div>

      {/* ── 3 Primary Interactive Glassmorphism Folders ── */}
      <div className="relative z-10">
        <ProjectExplorer onSelectCaseStudy={(project) => setSelectedProject(project)} />
      </div>

      {/* ── Technical Case Study Dialog (Full Keyboard Accessibility & Focus Control) ── */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Modal Dialog Card (Matching Premium Footer Glass Specifications) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-foreground p-6 sm:p-8 backdrop-blur-2xl shadow-2xl focus:outline-none"
              tabIndex={-1}
            >
              {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500"
              />

              {/* Close Button with Auto-Focus */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close Case Study (Escape)"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-hover)] text-muted-foreground backdrop-blur-md transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {selectedProject.category}
                </span>
                {selectedProject.featured && (
                  <span className="rounded-full bg-secondary/15 border border-secondary/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                    Featured Project
                  </span>
                )}
              </div>

              <h2
                id="case-study-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-foreground"
              >
                {selectedProject.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-secondary">
                {selectedProject.subtitle}
              </p>

              {/* Full-resolution Unaltered Application Screenshot */}
              <div className="relative mt-6 h-64 sm:h-96 w-full overflow-hidden rounded-2xl border border-white/10 dark:border-white/10 light:border-slate-200 bg-[#080811] dark:bg-[#080811] light:bg-slate-100">
                <Image
                  src={selectedProject.screenshotImage}
                  alt={`${selectedProject.title} Verified Application Screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-contain"
                />
              </div>

              {/* Structured Technical Case Study Breakdown */}
              <div className="mt-6 space-y-6">
                {/* One-Sentence Summary */}
                <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-4 backdrop-blur-md">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-secondary">
                    Core Value Proposition
                  </h4>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {selectedProject.oneLiner}
                  </p>
                </div>

                {/* Problem & Solution Grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-red-500/20 bg-red-950/20 light:bg-red-50/60 p-4.5 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400 light:text-red-600">
                      <AlertCircle className="h-4 w-4" />
                      <span>The Engineering Problem</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 light:bg-emerald-50/60 p-4.5 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 light:text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Implemented Solution</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture & Flow */}
                <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-5 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                    <Cpu className="h-4 w-4" />
                    <span>Architecture &amp; Technical Execution</span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {selectedProject.architecture}
                  </p>
                </div>

                {/* Documented Contribution */}
                <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-5 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
                    <Layers className="h-4 w-4" />
                    <span>My Documented Contribution</span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {selectedProject.contribution}
                  </p>
                </div>

                {/* Verified Tech Stack */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                    Verified Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--glass-border)] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-md transition-all hover:brightness-110 focus-visible:ring-2 focus-visible:ring-primary outline-none"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>View Code on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--surface-hover)] px-5 py-2.5 text-xs font-semibold text-secondary transition-all hover:bg-secondary/15 backdrop-blur-md focus-visible:ring-2 focus-visible:ring-secondary outline-none"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:underline outline-none"
                >
                  Close Case Study (Esc)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  )
}
