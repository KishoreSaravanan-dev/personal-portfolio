'use client'

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowUp, Mail, ExternalLink, RotateCcw } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/icons'
import { portfolio } from '@/lib/portfolio-data'

export function Footer() {
  const containerRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  // Interactive cursor lens for the Liquid Glass Wordmark
  const [isHovered, setIsHovered] = useState(false)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || reduceMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    mouseX.set(x)
    mouseY.set(y)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navLinks = [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer
      ref={containerRef}
      className="relative mt-20 w-full overflow-hidden border-t border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-2xl transition-colors duration-300"
      aria-label="Portfolio Footer"
    >
      {/* Top Refractive Edge Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* SVG Optical Filter for Liquid Glass Refraction */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="liquid-wordmark-refract">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="mx-auto w-[min(92%,76rem)] py-12 lg:py-16">
        {/* Top Info & Navigation Row */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* Brand & Summary */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                scrollToTop()
              }}
              className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded-full outline-none"
            >
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-primary/10 shadow-[0_0_15px_rgba(167,139,250,0.3)] transition-transform duration-300 group-hover:scale-110">
                <Image
                  src="/portfolio/brand/ks-mark.svg"
                  alt="KS"
                  width={18}
                  height={18}
                  className="h-4 w-4 object-contain"
                />
              </div>
              <span className="font-brand font-black tracking-wider uppercase text-base sm:text-lg">
                KISHORE<span className="text-secondary">.DEV</span>
              </span>
            </a>
            <p className="mt-3 max-w-sm font-body text-xs leading-relaxed text-muted-foreground">
              {portfolio.summary}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-col items-center gap-2.5 md:items-center">
            <p className="font-brand text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Navigation
            </p>
            <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 font-body text-xs font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary rounded outline-none"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Profiles & Direct Inquiries */}
          <div className="flex flex-col items-center gap-3 md:items-end">
            <p className="font-brand text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Connect
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="liquid-glass-button flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
              >
                <GithubIcon className="h-4 w-4" />
              </a>

              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="liquid-glass-button flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-[#0A66C2]"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${portfolio.email}`}
                aria-label="Email Kishore"
                className="liquid-glass-button flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-secondary"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* ── FOCAL ELEMENT: Liquid Glass Wordmark ── */}
        <div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative my-8 sm:my-12 flex w-full items-center justify-center overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] py-8 sm:py-14 backdrop-blur-xl shadow-2xl select-none"
        >
          {/* Subtle Caustic Background Wave */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--glass-refract)] to-transparent opacity-40" />

          {/* Interactive Cursor Lens Highlight */}
          {isHovered && !reduceMotion && (
            <motion.div
              style={{
                left: useSpring(useMotionValue(0)),
                top: useSpring(useMotionValue(0)),
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-r from-primary/30 via-secondary/30 to-primary/20 blur-2xl"
            />
          )}

          {/* The Refractive 3D Wordmark */}
          <div className="relative text-center">
            <span
              className="liquid-wordmark font-brand font-black block text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-tight uppercase transition-transform duration-300 hover:scale-[1.01]"
              style={{
                textShadow:
                  '0 2px 10px rgba(0,0,0,0.2), 0 20px 40px var(--glass-shadow)',
              }}
            >
              KISHORE
            </span>
            <p className="mt-1 font-body text-[11px] sm:text-xs font-medium tracking-[0.25em] uppercase text-muted-foreground/80">
              Full Stack Developer · AI Engineer
            </p>
          </div>
        </div>

        {/* Bottom Metadata & Controls Strip */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--glass-border)] pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {portfolio.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent('replay-tunnel-intro'))
              }}
              className="liquid-glass-button inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay Intro</span>
            </button>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="liquid-glass-button inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-medium text-muted-foreground hover:text-foreground"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 text-primary" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
