'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GraduationCap,
  Trophy,
  Award,
  ChevronDown,
  ChevronUp,
  Quote,
  Webhook,
  Terminal,
} from 'lucide-react'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { portfolio } from '@/lib/portfolio-data'

export function About() {
  const [showAllAchievements, setShowAllAchievements] = useState(false)
  const [showAllCerts, setShowAllCerts] = useState(false)

  const primaryAchievements = portfolio.achievements.slice(0, 3)
  const extraAchievements = portfolio.achievements.slice(3)

  const primaryCerts = portfolio.certifications.slice(0, 4)
  const extraCerts = portfolio.certifications.slice(4)

  return (
    <Section id="about" className="relative py-20" aria-label="About Kishore S">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-20 top-1/4 h-[30rem] w-[30rem] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute -right-20 bottom-1/4 h-[30rem] w-[30rem] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      {/* Editorial Section Header */}
      <div className="relative z-10 mb-12">
        <SectionHeader
          label="About Me"
          title={
            <>
              I build software that solves{' '}
              <span className="font-editorial italic font-normal text-gradient">real problems.</span>
            </>
          }
          description="I'm a Computer Science student and Full Stack Developer from Chennai, focused on modern web applications, backend systems, and practical AI."
        />
      </div>

      {/* Editorial Bento Grid */}
      <div className="relative z-10 grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* ── CARD 1: What I Build (col-span-7) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="relative col-span-12 flex flex-col justify-between overflow-hidden rounded-3xl liquid-glass-card p-7 sm:p-9 shadow-2xl md:col-span-7"
        >
          {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div>
            <div className="flex items-center gap-2 font-brand text-xs font-bold uppercase tracking-wider text-primary">
              <Terminal className="h-4 w-4" />
              <span>Core Craft</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              What I <span className="font-editorial italic font-normal text-primary">Build</span>
            </h3>

            <p className="mt-3 font-body text-base font-normal leading-relaxed text-muted-foreground sm:text-lg">
              Responsive applications, REST APIs, and AI-powered tools designed for real users.
            </p>

            <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground/80">
              I focus on reliable full-stack architecture with predictable state management, efficient database queries, and private, on-device intelligence where appropriate.
            </p>
          </div>

          {/* Key Technology Chips */}
          <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
            {[
              { name: 'React', accent: '#60A5FA' },
              { name: 'TypeScript', accent: '#38BDF8' },
              { name: 'FastAPI', accent: '#2DD4BF' },
              { name: 'Applied AI', accent: '#A78BFA' },
            ].map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-3.5 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-[var(--glass-bg)]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: tech.accent }}
                />
                {tech.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── CARD 2: Education (col-span-5) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative col-span-12 flex flex-col justify-between overflow-hidden rounded-3xl liquid-glass-card p-7 sm:p-9 shadow-2xl md:col-span-5"
        >
          {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div>
            <div className="flex items-center gap-2 font-brand text-xs font-bold uppercase tracking-wider text-secondary">
              <GraduationCap className="h-4 w-4" />
              <span>Academic Foundation</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
              Academic <span className="font-editorial italic font-normal text-secondary">Journey</span>
            </h3>

            <div className="mt-4 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-4 backdrop-blur-sm">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                2023–2027
              </span>
              <h4 className="mt-1 font-semibold text-foreground">
                B.E. Computer Science and Engineering
              </h4>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Agni College of Technology · Chennai
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                <span>CGPA:</span>
                <span className="font-bold">{portfolio.education.cgpa}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[var(--glass-border)] pt-3 text-xs text-muted-foreground">
            <span>HSC · V.O.C Vidyalaya</span>
            <span className="font-mono">May 2023</span>
          </div>
        </motion.div>

        {/* ── CARD 3: Achievements (col-span-7) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative col-span-12 flex flex-col justify-between overflow-hidden rounded-3xl liquid-glass-card p-7 sm:p-9 shadow-2xl md:col-span-7"
        >
          {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-brand text-xs font-bold uppercase tracking-wider text-secondary">
                <Trophy className="h-4 w-4" />
                <span>Honors &amp; Recognition</span>
              </div>
              <span className="font-body text-xs text-muted-foreground">
                {portfolio.achievements.length} Milestones
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
              Key <span className="font-editorial italic font-normal text-secondary">Milestones</span>
            </h3>

            {/* Finalist & Shortlist Listings */}
            <div className="mt-4 space-y-3">
              {primaryAchievements.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-3.5 backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-[var(--glass-bg)]"
                >
                  <Webhook className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}

              <AnimatePresence>
                {showAllAchievements && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-3 overflow-hidden pt-1"
                  >
                    {extraAchievements.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-3.5 backdrop-blur-sm"
                      >
                        <Webhook className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <h4 className="text-sm font-semibold text-foreground">
                            {item.title}
                          </h4>
                          <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-4 pt-2">
            <button
              type="button"
              onClick={() => setShowAllAchievements((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-primary rounded-full outline-none"
            >
              <span>{showAllAchievements ? 'Show Less' : `+ ${extraAchievements.length} More Engineering Milestones`}</span>
              {showAllAchievements ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </motion.div>

        {/* ── CARD 4: Personal Philosophy (col-span-5) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative col-span-12 flex flex-col justify-between overflow-hidden rounded-3xl liquid-glass-card p-7 sm:p-9 shadow-2xl md:col-span-5"
        >
          {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div>
            <div className="flex items-center gap-2 font-brand text-xs font-bold uppercase tracking-wider text-primary">
              <Quote className="h-4 w-4" />
              <span>Personal Philosophy</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
              Guiding <span className="font-editorial italic font-normal text-primary">Principles</span>
            </h3>

            <div className="mt-5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-5 backdrop-blur-sm">
              <p className="font-editorial text-lg sm:text-xl font-normal italic leading-relaxed text-foreground/95">
                &ldquo;Build useful things. Learn continuously. Improve through practice.&rdquo;
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-muted-foreground/80">
            A developer mindset rooted in pragmatic execution—delivering reliable software that serves real needs and refining skills through real-world feedback.
          </p>
        </motion.div>
      </div>

      {/* ── COMPACT EXPANDABLE CERTIFICATIONS (Liquid Glass) ── */}
      <div className="relative z-10 mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--glass-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-primary" />
            <h4 className="font-display text-lg font-bold text-foreground">
              Certifications &amp; Training
            </h4>
            <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {portfolio.certifications.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowAllCerts((v) => !v)}
            className="liquid-glass-button inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            <span>{showAllCerts ? 'Show Less' : `View All (${portfolio.certifications.length})`}</span>
            {showAllCerts ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {primaryCerts.map((cert) => (
            <div
              key={cert.name}
              className="group flex flex-col justify-between rounded-2xl liquid-glass-surface p-4.5 shadow-md backdrop-blur-sm transition-all hover:border-primary/40 hover:-translate-y-0.5"
            >
              <div>
                <h5 className="text-sm font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                  {cert.name}
                </h5>
                <p className="mt-1 text-xs text-secondary font-medium">
                  {cert.issuer}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--glass-border)] pt-2 text-[11px] text-muted-foreground">
                <span>{cert.credentialType}</span>
                <span className="font-mono text-primary/70">Verified</span>
              </div>
            </div>
          ))}

          <AnimatePresence>
            {showAllCerts &&
              extraCerts.map((cert) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="group flex flex-col justify-between rounded-2xl liquid-glass-surface p-4.5 shadow-md backdrop-blur-sm transition-all hover:border-primary/40 hover:-translate-y-0.5"
                >
                  <div>
                    <h5 className="text-sm font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                      {cert.name}
                    </h5>
                    <p className="mt-1 text-xs text-secondary font-medium">
                      {cert.issuer}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--glass-border)] pt-2 text-[11px] text-muted-foreground">
                    <span>{cert.credentialType}</span>
                    <span className="font-mono text-primary/70">Verified</span>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
