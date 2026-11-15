'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Home,
  User,
  Cpu,
  Folder,
  Briefcase,
  Mail,
  Download,
  ArrowRight,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/icons'
import { portfolio } from '@/lib/portfolio-data'

export function Footer() {
  const reduceMotion = useReducedMotion()

  const navLinks = [
    { label: 'Home', href: '#top', icon: Home },
    { label: 'About', href: '#about', icon: User },
    { label: 'Skills', href: '#skills', icon: Cpu },
    { label: 'Projects', href: '#projects', icon: Folder },
    { label: 'Experience', href: '#experience', icon: Briefcase },
    { label: 'Contact', href: '#contact', icon: Mail },
  ]

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === '#top') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer
      className="relative z-10 w-full pt-16 pb-12 sm:pt-20 sm:pb-16"
      aria-label="Site Footer"
    >
      {/* ── Main Liquid Glass Container ── */}
      <motion.div
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative mx-auto w-[min(94%,76rem)] overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-8 sm:p-12 md:p-14 backdrop-blur-2xl shadow-2xl transition-colors duration-300"
      >
        {/* Subtle Ambient Reflections (Cyan & Purple Highlights) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-secondary/10 blur-3xl transition-opacity duration-500"
        />

        {/* Soft Refractive Illuminated Top Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        />

        {/* ── Subtle Background Wordmark (Faint, Non-obstructive Outline) ── */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-4 hidden select-none md:block opacity-[0.035] dark:opacity-[0.045] light:opacity-[0.03] transition-opacity"
        >
          <span className="font-brand font-black text-7xl lg:text-8xl tracking-widest uppercase text-foreground/80 [-webkit-text-stroke:1.5px_currentColor]">
            KISHORE
          </span>
        </div>

        {/* ── Balanced Three-Column Layout ── */}
        <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Column 1: Personal Branding (5 Cols) */}
          <div className="flex flex-col items-start md:col-span-5">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, '#top')}
              className="group inline-flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Kishore S Homepage"
            >
              <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-primary/10 shadow-[0_0_15px_rgba(167,139,250,0.3)] transition-transform duration-300 group-hover:scale-110">
                <span className="font-brand text-xs font-black tracking-tight text-primary select-none flex items-center justify-center leading-none">
                  SK
                </span>
              </div>
              <span className="font-brand font-black tracking-wider uppercase text-base sm:text-lg text-foreground">
                KISHORE<span className="text-secondary">.DEV</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-muted-foreground">
              Full Stack Developer &amp; AI Engineer building responsive
              applications and practical AI solutions.
            </p>

            {/* Availability Indicator */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 dark:text-emerald-400 light:text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Open to Opportunities</span>
            </div>
          </div>

          {/* Column 2: Navigation Links (3.5 Cols) */}
          <div className="flex flex-col items-start md:col-span-3 lg:col-span-3">
            <h3 className="font-brand text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Navigation
            </h3>
            <nav
              className="mt-4 flex flex-col gap-2.5 font-body text-sm font-medium"
              aria-label="Footer Navigation"
            >
              {navLinks.map((link) => {
                const IconComponent = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="group inline-flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary rounded outline-none"
                  >
                    <IconComponent className="h-4 w-4 text-primary/70 transition-colors group-hover:text-primary" />
                    <span>{link.label}</span>
                  </a>
                )
              })}
            </nav>
          </div>

          {/* Column 3: Connect (4 Cols) */}
          <div className="flex flex-col items-start md:col-span-4 lg:col-span-4">
            <h3 className="font-brand text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {/* GitHub */}
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="liquid-glass-button flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition-all hover:scale-110 hover:text-primary hover:border-primary/50 shadow-md focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              {/* LinkedIn */}
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="liquid-glass-button flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition-all hover:scale-110 hover:text-[#0A66C2] hover:border-[#0A66C2]/50 shadow-md focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${portfolio.email}`}
                aria-label="Send Direct Email"
                className="liquid-glass-button flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition-all hover:scale-110 hover:text-secondary hover:border-secondary/50 shadow-md focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <Mail className="h-4 w-4" />
              </a>

              {/* Download Resume */}
              <a
                href="/Kishore_S_Resume.pdf"
                download="Kishore_S_Resume.pdf"
                aria-label="Download Kishore S Resume PDF"
                className="liquid-glass-button flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition-all hover:scale-110 hover:text-primary hover:border-primary/50 shadow-md focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <Download className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* ── Footer Bottom Row ── */}
        <div className="relative z-10 mt-10 sm:mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--glass-border)] pt-6 sm:pt-8 sm:flex-row">
          <p className="font-body text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Kishore S. Built with purpose.
          </p>

          {/* Pill-shaped Liquid Glass Contact Action Button */}
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full border border-primary/35 bg-primary/10 px-5 py-2.5 text-xs font-semibold text-foreground shadow-[0_0_20px_rgba(167,139,250,0.15)] transition-all hover:scale-[1.03] hover:border-secondary hover:bg-secondary/15 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] focus-visible:ring-2 focus-visible:ring-primary outline-none"
          >
            <span>Let&apos;s build something great</span>
            <ArrowRight className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:translate-x-1 group-hover:text-secondary" />
          </a>
        </div>
      </motion.div>
    </footer>
  )
}
