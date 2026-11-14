'use client'

/**
 * Liquid Glass Navbar
 * Inspired by Guglielmo Giannattasio (guglielmogiannattasio.it / 21st.dev)
 * 
 * Features:
 * - Liquid glass distortion & water droplet stretching / merging physics
 * - WebGL2 liquid shader with CSS gooey SVG fallback
 * - Ripple effects on selection
 * - Animated icon effects (glow, wave, spin, drop, ripple)
 * - Accessible keyboard navigation & mobile drawer
 */

import React, { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  User,
  Cpu,
  FolderGit2,
  Briefcase,
  Mail,
  Download,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react'
import { useTheme } from '@/components/portfolio/theme-context'

export interface LiquidNavItem {
  id: string
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  fx?: 'glow' | 'wave' | 'spin' | 'plane' | 'drop' | 'ripple'
}

export const NimbusIcons = {
  home: Home,
  user: User,
  cpu: Cpu,
  folder: FolderGit2,
  briefcase: Briefcase,
  mail: Mail,
}

// ── WebGL Liquid Droplet Shader ──────────────────────────────────────
const VERTEX_SHADER = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = (a_pos + 1.0) * 0.5;
  v_uv.y = 1.0 - v_uv.y;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_res;
uniform vec2 u_drop_pos;
uniform vec2 u_prev_pos;
uniform float u_stretch;
uniform float u_ripple_time;
uniform vec2 u_ripple_pos;
uniform float u_time;

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = uv;
  p.x *= aspect;

  vec2 dPos = u_drop_pos;
  dPos.x *= aspect;

  vec2 prevPos = u_prev_pos;
  prevPos.x *= aspect;

  // Primary droplet
  float d1 = length(p - dPos);
  // Trailing stretched droplet
  float d2 = length(p - prevPos);

  // Metaball field
  float r1 = 0.045;
  float r2 = 0.038 * u_stretch;
  float f = (r1 * r1) / max(0.0001, d1 * d1) + (r2 * r2) / max(0.0001, d2 * d2);

  // Ripple propagation
  float rippleDist = length(p - (u_ripple_pos * vec2(aspect, 1.0)));
  float ripple = 0.0;
  if (u_ripple_time > 0.0 && u_ripple_time < 1.0) {
    float waveRadius = u_ripple_time * 0.18;
    float wave = sin((rippleDist - waveRadius) * 45.0) * exp(-u_ripple_time * 4.0);
    ripple = smoothstep(0.02, 0.0, abs(rippleDist - waveRadius)) * wave * 0.15;
  }

  // Liquid threshold
  float threshold = 1.0;
  if (f > threshold) {
    // Normal calculation
    vec2 eps = vec2(0.002, 0.0);
    float fx1 = (r1 * r1) / max(0.0001, dot(p + eps.xy - dPos, p + eps.xy - dPos));
    float fx2 = (r1 * r1) / max(0.0001, dot(p - eps.xy - dPos, p - eps.xy - dPos));
    float fy1 = (r1 * r1) / max(0.0001, dot(p + eps.yx - dPos, p + eps.yx - dPos));
    float fy2 = (r1 * r1) / max(0.0001, dot(p - eps.yx - dPos, p - eps.yx - dPos));

    vec3 normal = normalize(vec3(fx1 - fx2, fy1 - fy2, 0.25));
    vec3 lightDir = normalize(vec3(0.3, 0.5, 0.8));
    float spec = pow(max(0.0, dot(normal, lightDir)), 14.0);

    // Violet to cyan water gradient
    vec3 waterColor = mix(vec3(0.55, 0.35, 0.95), vec3(0.15, 0.75, 0.92), uv.x);
    vec3 color = waterColor * 0.45 + vec3(spec * 0.75);
    color += ripple * vec3(0.4, 0.8, 1.0);

    float alpha = smoothstep(threshold, threshold + 0.15, f) * 0.45;
    fragColor = vec4(color, alpha);
  } else {
    // Subtle background ripple trace
    if (abs(ripple) > 0.005) {
      fragColor = vec4(0.3, 0.6, 1.0, abs(ripple) * 0.3);
    } else {
      fragColor = vec4(0.0);
    }
  }
}
`

export interface LiquidNavbarProps {
  items: LiquidNavItem[]
  activeId: string
  onSelect: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void
  brandHref?: string
  resumeHref?: string
}

export function LiquidNavbar({
  items,
  activeId,
  onSelect,
  brandHref = '#top',
  resumeHref = '/Kishore_S_Resume.pdf',
}: LiquidNavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [ripple, setRipple] = useState<{ x: number; y: number; time: number } | null>(null)
  const [glSupported, setGlSupported] = useState(false)

  const navRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glProgramRef = useRef<WebGLProgram | null>(null)
  const glContextRef = useRef<WebGL2RenderingContext | null>(null)

  // Current and target droplet positions for physics
  const dropPos = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 })
  const prevPos = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 })
  const targetPos = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 })
  const stretch = useRef<number>(0)

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  )

  // Update target position based on active item
  const updatePositions = useCallback(() => {
    const navEl = navRef.current
    const activeEl = itemRefs.current[activeIndex]
    if (!navEl || !activeEl) return

    const navRect = navEl.getBoundingClientRect()
    const activeRect = activeEl.getBoundingClientRect()

    const x = (activeRect.left + activeRect.width / 2 - navRect.left) / navRect.width
    const y = (activeRect.top + activeRect.height / 2 - navRect.top) / navRect.height

    prevPos.current = { ...dropPos.current }
    targetPos.current = { x, y }
  }, [activeIndex])

  useEffect(() => {
    updatePositions()
    window.addEventListener('resize', updatePositions)
    return () => window.removeEventListener('resize', updatePositions)
  }, [updatePositions])

  // WebGL Initialization
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
    if (!gl) {
      setGlSupported(false)
      return
    }

    try {
      const vs = gl.createShader(gl.VERTEX_SHADER)!
      gl.shaderSource(vs, VERTEX_SHADER)
      gl.compileShader(vs)

      const fs = gl.createShader(gl.FRAGMENT_SHADER)!
      gl.shaderSource(fs, FRAGMENT_SHADER)
      gl.compileShader(fs)

      const prog = gl.createProgram()!
      gl.attachShader(prog, vs)
      gl.attachShader(prog, fs)
      gl.linkProgram(prog)

      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        setGlSupported(false)
        return
      }

      glProgramRef.current = prog
      glContextRef.current = gl
      setGlSupported(true)

      // Setup quad
      const quad = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1])
      const buf = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW)

      const posLoc = gl.getAttribLocation(prog, 'a_pos')
      gl.enableVertexAttribArray(posLoc)
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)
    } catch {
      setGlSupported(false)
    }
  }, [])

  // WebGL Render Loop with Droplet Physics
  useEffect(() => {
    if (!glSupported) return

    let animId: number
    let startTime = performance.now()

    const render = (now: number) => {
      const gl = glContextRef.current
      const prog = glProgramRef.current
      const canvas = canvasRef.current
      if (!gl || !prog || !canvas) return

      // Smooth spring interpolation
      const dx = targetPos.current.x - dropPos.current.x
      const dy = targetPos.current.y - dropPos.current.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      dropPos.current.x += dx * 0.18
      dropPos.current.y += dy * 0.18

      // Trailing droplet follow with delay
      prevPos.current.x += (dropPos.current.x - prevPos.current.x) * 0.12
      prevPos.current.y += (dropPos.current.y - prevPos.current.y) * 0.12

      // Calculate stretching factor
      stretch.current = Math.min(1.0, dist * 8.0)

      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.useProgram(prog)

      gl.uniform2f(gl.getUniformLocation(prog, 'u_res'), canvas.width, canvas.height)
      gl.uniform2f(gl.getUniformLocation(prog, 'u_drop_pos'), dropPos.current.x, dropPos.current.y)
      gl.uniform2f(gl.getUniformLocation(prog, 'u_prev_pos'), prevPos.current.x, prevPos.current.y)
      gl.uniform1f(gl.getUniformLocation(prog, 'u_stretch'), stretch.current)

      // Ripple uniform
      const elapsedRipple = ripple ? (now - ripple.time) / 1000 : 2.0
      gl.uniform1f(gl.getUniformLocation(prog, 'u_ripple_time'), elapsedRipple)
      gl.uniform2f(
        gl.getUniformLocation(prog, 'u_ripple_pos'),
        ripple ? ripple.x : 0.5,
        ripple ? ripple.y : 0.5
      )
      gl.uniform1f(gl.getUniformLocation(prog, 'u_time'), (now - startTime) / 1000)

      gl.drawArrays(gl.TRIANGLES, 0, 6)
      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(animId)
  }, [glSupported, ripple])

  // Handle Item Click with Ripple trigger
  const handleItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: LiquidNavItem,
    idx: number
  ) => {
    onSelect(e, item.id)
    const el = itemRefs.current[idx]
    const navEl = navRef.current
    if (el && navEl) {
      const navRect = navEl.getBoundingClientRect()
      const itemRect = el.getBoundingClientRect()
      setRipple({
        x: (itemRect.left + itemRect.width / 2 - navRect.left) / navRect.width,
        y: (itemRect.top + itemRect.height / 2 - navRect.top) / navRect.height,
        time: performance.now(),
      })
    }
  }

  return (
    <>
      {/* SVG Gooey Filter for CSS Fallback */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="liquid-glass-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed inset-x-0 top-4 z-50 mx-auto w-[min(94%,68rem)]"
      >
        {/* Main Floating Liquid Pill */}
        <div
          ref={navRef}
          className="relative flex items-center justify-between rounded-full border border-[var(--glass-border)] bg-[var(--nav-bg)] px-4 py-2.5 shadow-[0_12px_40px_var(--glass-shadow)] backdrop-blur-2xl sm:px-6 transition-colors duration-300"
        >
          {/* Top Glass Rim Specular Highlight */}
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* WebGL Droplet Canvas */}
          {glSupported && (
            <canvas
              ref={canvasRef}
              width={800}
              height={56}
              className="pointer-events-none absolute inset-0 h-full w-full rounded-full opacity-90"
              aria-hidden="true"
            />
          )}

          {/* Brand Wordmark with KS Monogram */}
          <a
            href={brandHref}
            onClick={(e) => onSelect(e, 'top')}
            className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary rounded-full outline-none"
            aria-label="Kishore S Homepage"
          >
            <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-primary/10 shadow-[0_0_15px_rgba(167,139,250,0.3)] transition-transform duration-300 group-hover:scale-110">
              <Image
                src="/portfolio/brand/ks-mark.svg"
                alt="KS Monogram"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
            </div>
            <span className="font-brand font-black tracking-wider uppercase text-sm sm:text-base">
              KISHORE<span className="text-secondary">.DEV</span>
            </span>
          </a>

          {/* Desktop Navigation Items */}
          <nav
            className="relative hidden items-center gap-1 md:flex"
            aria-label="Main Navigation"
            style={{ filter: glSupported ? undefined : 'url(#liquid-glass-goo)' }}
          >
            {items.map((item, idx) => {
              const isActive = activeId === item.id
              const IconComponent = item.icon

              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  href={item.href}
                  onClick={(e) => handleItemClick(e, item, idx)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-body text-xs font-semibold tracking-wide transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none sm:text-sm ${
                    isActive
                      ? 'text-foreground font-bold'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {/* CSS Fallback Liquid Pill Animation */}
                  {isActive && (
                    <motion.span
                      layoutId="liquid-pill-active"
                      className="absolute inset-0 -z-10 rounded-full border border-primary/40 bg-gradient-to-r from-primary/20 to-secondary/20 shadow-[0_0_20px_rgba(167,139,250,0.35)] backdrop-blur-md"
                      transition={{
                        type: 'spring',
                        stiffness: 350,
                        damping: 24,
                      }}
                    />
                  )}

                  {/* Micro-animated Nimbus Icon */}
                  <span
                    className={`transition-transform duration-300 ${
                      item.fx === 'glow' && isActive
                        ? 'text-primary drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]'
                        : item.fx === 'wave' && (isActive || hoveredIdx === idx)
                        ? 'text-secondary -rotate-12 scale-110'
                        : item.fx === 'spin' && (isActive || hoveredIdx === idx)
                        ? 'text-cyan-400 rotate-180 duration-500'
                        : item.fx === 'drop' && (isActive || hoveredIdx === idx)
                        ? 'text-violet-400 translate-y-[-2px]'
                        : isActive
                        ? 'text-secondary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    <IconComponent className="h-3.5 w-3.5" />
                  </span>

                  <span>{item.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Right Action: Download Resume, Theme Toggle & Mobile Toggle */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-foreground transition-all hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary outline-none"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-primary" />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.a
              href={resumeHref}
              download="Kishore_S_Resume.pdf"
              whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(167,139,250,0.4)' }}
              whileTap={{ scale: 0.96 }}
              className="hidden items-center gap-2 rounded-full border border-primary/30 bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:brightness-110 focus-visible:ring-2 focus-visible:ring-primary outline-none sm:inline-flex sm:text-sm"
              aria-label="Download Kishore S Resume PDF"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </motion.a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-foreground focus-visible:ring-2 focus-visible:ring-primary outline-none md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Liquid Drawer */}
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="mt-3 overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--nav-bg)] p-3.5 shadow-2xl backdrop-blur-2xl md:hidden"
              aria-label="Mobile Navigation Drawer"
            >
              {items.map((item, i) => {
                const isActive = activeId === item.id
                const IconComponent = item.icon
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      setOpen(false)
                      onSelect(e, item.id)
                    }}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary outline-none ${
                      isActive
                        ? 'border border-primary/30 bg-primary/15 text-foreground'
                        : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent
                        className={`h-4 w-4 ${
                          isActive ? 'text-secondary' : 'text-muted-foreground'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>
                  </motion.a>
                )
              })}

              {/* Theme Toggle inside Drawer */}
              <button
                type="button"
                onClick={toggleTheme}
                className="mt-2 flex w-full items-center justify-between rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 outline-none"
              >
                <span className="flex items-center gap-3">
                  {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-primary" />}
                  <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
                </span>
                <span className="text-xs text-muted-foreground uppercase font-mono">{theme}</span>
              </button>

              <a
                href={resumeHref}
                download="Kishore_S_Resume.pdf"
                onClick={() => setOpen(false)}
                className="mt-2.5 flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-110 focus-visible:ring-2 focus-visible:ring-primary outline-none"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}

