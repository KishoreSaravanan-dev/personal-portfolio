import { AnimatedBackground } from '@/components/portfolio/animated-background'
import { LiquidBackground } from '@/components/portfolio/liquid-background'
import { ProjectTunnelIntro } from '@/components/portfolio/project-tunnel-intro'
import { Navbar } from '@/components/portfolio/navbar'
import { Hero } from '@/components/portfolio/hero'
import { LoadingProvider } from '@/components/portfolio/loading-context'
import dynamic from 'next/dynamic'

const About = dynamic(() => import('@/components/portfolio/about').then((mod) => mod.About))
const Skills = dynamic(() => import('@/components/portfolio/skills').then((mod) => mod.Skills))
const Projects = dynamic(() => import('@/components/portfolio/projects').then((mod) => mod.Projects))
const Experience = dynamic(() => import('@/components/portfolio/experience').then((mod) => mod.Experience))
const Contact = dynamic(() => import('@/components/portfolio/contact').then((mod) => mod.Contact))
const Footer = dynamic(() => import('@/components/portfolio/footer').then((mod) => mod.Footer))

export default function Page() {
  return (
    <LoadingProvider>
      <div id="top" className="relative min-h-screen overflow-x-hidden" style={{ isolation: 'isolate' }}>
        {/* ── Background Layer: Liquid Sculpture WebGL Canvas (z-0) & Tint Overlay (z-1) ── */}
        <LiquidBackground />

        {/* ── Ambient Layer: Subtle floating particles and cursor glow (z-1, pointer-events: none) ── */}
        <AnimatedBackground />

        {/* ── Cinematic Branded Intro Overlay (z-50/100, auto-dismisses) ── */}
        <ProjectTunnelIntro />

        {/* ── Main Foreground Content (z-2) ── */}
        <div className="relative z-[2] flex flex-col">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <Footer />
        </div>
      </div>
    </LoadingProvider>
  )
}
