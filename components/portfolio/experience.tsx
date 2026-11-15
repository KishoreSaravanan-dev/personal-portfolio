'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { MapPin, CalendarDays, TrendingUp, CheckCircle2, Briefcase, Webhook } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { portfolio } from '@/lib/portfolio-data'

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  })
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <Section id="experience" className="relative py-20" aria-label="Professional Experience">
      <div className="relative z-10 mb-14">
        <SectionHeader
          label="Work History"
          title={
            <>
              Professional{' '}
              <span className="font-editorial italic font-normal text-gradient">Experience</span>
            </>
          }
          description="Hands-on software engineering experience spanning search engine initiatives, full-stack application development, and high-performance REST APIs."
        />
      </div>

      <div ref={containerRef} className="relative mx-auto max-w-4xl">
        {/* Animated timeline connector line */}
        <div
          className="absolute left-6 top-6 bottom-6 w-px bg-[var(--glass-border)]"
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-x-0 top-0 bg-gradient-to-b from-primary via-secondary to-primary/20"
            style={{ height: reduceMotion ? '100%' : height }}
          />
        </div>

        <div className="relative space-y-8 pl-14 sm:pl-16">
          {portfolio.experience.map((job, idx) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline indicator node */}
              <div
                className="absolute -left-14 sm:-left-16 top-5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center"
                aria-hidden="true"
              >
                <span className="absolute h-8 w-8 rounded-full bg-primary/20 blur-md" />
                <span className="relative flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full border-2 border-primary bg-[var(--background)] shadow-[0_0_12px_rgba(167,139,250,0.6)]">
                  <span className={`h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full ${job.current ? 'bg-secondary animate-pulse' : 'bg-primary'}`} />
                </span>
              </div>

              {/* Compact Liquid Glass Experience Card */}
              <div className="group relative overflow-hidden rounded-3xl liquid-glass-card p-6 sm:p-8 shadow-2xl transition-all duration-300">
                {/* Subtle Ambient Reflections (Cyan & Purple Highlights matching Footer) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500"
                />

                {/* Subtle top light edge */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--glass-border)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-primary shadow-inner">
                      {job.current ? <Webhook className="h-5 w-5 text-secondary" /> : <Briefcase className="h-5 w-5 text-primary" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground">
                          {job.company}
                        </h3>
                        {job.current && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-secondary/40 bg-secondary/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary">
                            Current Initiative
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-primary">
                        {job.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-2.5 py-1 font-medium text-[11px] sm:text-xs text-muted-foreground backdrop-blur-sm">
                      <CalendarDays className="h-3 w-3 text-secondary" />
                      {job.period}
                    </span>
                    {job.location && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-2.5 py-1 font-medium text-[11px] sm:text-xs text-muted-foreground backdrop-blur-sm">
                        <MapPin className="h-3 w-3 text-secondary" />
                        {job.location}
                      </span>
                    )}
                  </div>
                </div>

                {/* Short Description */}
                <p className="mt-4 text-xs sm:text-sm font-medium leading-relaxed text-foreground/90">
                  {job.description}
                </p>

                {/* Key Bullet Points */}
                {job.bullets && job.bullets.length > 0 && (
                  <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {job.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Highlight Badge (if documented) */}
                {job.highlight && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
                    <TrendingUp className="h-3.5 w-3.5 text-secondary" />
                    <span>{job.highlight}</span>
                  </div>
                )}

                {/* Relevant Technology Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--glass-border)]">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-foreground/80 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Opportunity status banner */}
        <div className="mt-8 pl-14 sm:pl-16">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-dashed border-primary/35 bg-primary/5 px-4 py-2.5 sm:px-5 sm:py-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-secondary" />
            </span>
            <span className="text-xs font-medium text-foreground/90 sm:text-sm">
              Open to full-time software engineering and entry-level developer roles
            </span>
          </div>
        </div>
      </div>
    </Section>
  )
}
