'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BrainCircuit,
  Layers,
  Terminal,
  X,
  BookOpen,
  ExternalLink,
} from 'lucide-react'
import { portfolio, type ProjectItem } from '@/lib/portfolio-data'
import { GlassFolder, type GlassFolderFile } from '@/components/ui/glass-folder-cards'
import { GithubIcon } from '@/components/ui/icons'
import { useTheme } from '@/components/portfolio/theme-context'

interface ProjectExplorerProps {
  onSelectCaseStudy: (project: ProjectItem) => void
}

interface ExplorerFolder {
  id: string
  label: string
  subtitle: string
  description: string
  meta: string
  accentColor: string
  accentRgb: string
  art: 'dusk' | 'aurora' | 'glacier'
  seed: number
  icon: React.ReactNode
  projects: ProjectItem[]
  files: GlassFolderFile[]
}

export function ProjectExplorer({ onSelectCaseStudy }: ProjectExplorerProps) {
  const { theme } = useTheme()
  const [activePopupFolder, setActivePopupFolder] = useState<ExplorerFolder | null>(null)
  const [mounted, setMounted] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Map project ID to ProjectItem
  const projectMap = new Map<string, ProjectItem>()
  portfolio.projects.forEach((p) => projectMap.set(p.id, p))

  const toFolderFile = (project: ProjectItem, accent: string): GlassFolderFile => ({
    id: project.id,
    name: project.title,
    meta: project.category,
    description: project.oneLiner,
    tags: project.tech,
    image: project.coverImage,
    github: project.github,
    demo: project.demo,
    accentColor: accent,
    onCaseStudy: () => onSelectCaseStudy(project),
  })

  // Group projects into the 3 folders
  const aiProjects = [projectMap.get('neurotriage'), projectMap.get('claimagent')].filter(
    (p): p is ProjectItem => Boolean(p)
  )

  const fullstackProjects = [projectMap.get('vibework'), projectMap.get('agnis-capsule')].filter(
    (p): p is ProjectItem => Boolean(p)
  )

  const devtoolProjects = [projectMap.get('local-resume-checker')].filter(
    (p): p is ProjectItem => Boolean(p)
  )

  const folders: ExplorerFolder[] = [
    {
      id: 'ai',
      label: 'AI Systems',
      subtitle: 'Neural Triaging & Multi-Agent Pipelines',
      description: 'Autonomous multi-agent pipelines and intelligent triage workflows with deterministic local fallbacks.',
      meta: `${aiProjects.length} Systems`,
      accentColor: '#A78BFA',
      accentRgb: '167, 139, 250',
      art: 'dusk',
      seed: 19,
      icon: <BrainCircuit className="h-5 w-5" />,
      projects: aiProjects,
      files: aiProjects.map((p) => toFolderFile(p, '#A78BFA')),
    },
    {
      id: 'fullstack',
      label: 'Full Stack',
      subtitle: 'Real-Time Platforms & Enterprise Apps',
      description: 'Collaborative workspaces, database architectures, and end-to-end encrypted ledger platforms.',
      meta: `${fullstackProjects.length} Platforms`,
      accentColor: '#22D3EE',
      accentRgb: '34, 211, 238',
      art: 'aurora',
      seed: 37,
      icon: <Layers className="h-5 w-5" />,
      projects: fullstackProjects,
      files: fullstackProjects.map((p) => toFolderFile(p, '#22D3EE')),
    },
    {
      id: 'devtools',
      label: 'Developer Tools',
      subtitle: 'Privacy-Preserving On-Device Analyzers',
      description: 'Zero-cloud ATS parsers and on-device NLP analyzers engineered for developer productivity and privacy.',
      meta: `${devtoolProjects.length} Tool`,
      accentColor: '#60A5FA',
      accentRgb: '96, 165, 250',
      art: 'glacier',
      seed: 53,
      icon: <Terminal className="h-5 w-5" />,
      projects: devtoolProjects,
      files: devtoolProjects.map((p) => toFolderFile(p, '#60A5FA')),
    },
  ]

  const openFolderPopup = (folder: ExplorerFolder, e?: React.MouseEvent<HTMLElement>) => {
    if (e) triggerRef.current = e.currentTarget
    setActivePopupFolder(folder)
  }

  const closeFolderPopup = useCallback(() => {
    setActivePopupFolder(null)
    setTimeout(() => {
      triggerRef.current?.focus()
      triggerRef.current = null
    }, 50)
  }, [])

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    if (activePopupFolder) {
      document.body.style.overflow = 'hidden'
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') closeFolderPopup()
      }
      document.addEventListener('keydown', handleKeyDown)
      setTimeout(() => closeButtonRef.current?.focus(), 50)
      return () => {
        document.body.style.overflow = ''
        document.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [activePopupFolder, closeFolderPopup])

  return (
    <div className="relative mt-4 w-full">
      {/* Glass Folders 3-Column Responsive Grid */}
      <div className="grid grid-cols-1 items-start justify-items-center gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {folders.map((folder, idx) => {
          return (
            <motion.div
              key={folder.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="flex flex-col items-center w-full max-w-[340px]"
            >
              {/* Folder Component (Clicking anywhere opens popup overlay) */}
              <div
                onClick={(e) => openFolderPopup(folder, e)}
                className="cursor-pointer transition-transform duration-300 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-primary rounded-2xl outline-none"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openFolderPopup(folder)
                  }
                }}
                aria-haspopup="dialog"
                aria-label={`Open ${folder.label} folder popup`}
              >
                <GlassFolder
                  label={folder.label}
                  meta={folder.meta}
                  tone={theme}
                  art={folder.art}
                  seed={folder.seed}
                  accentColor={folder.accentColor}
                  accentRgb={folder.accentRgb}
                  icon={folder.icon}
                  files={folder.files}
                  open={false}
                  appearDelay={idx * 120}
                  width={320}
                />
              </div>

              {/* Subtitle */}
              <div className="mt-3.5 flex flex-col items-center text-center w-full">
                <p className="text-xs font-semibold text-muted-foreground/80 tracking-wide">
                  {folder.subtitle}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Floating Liquid-Glass Popup Dialog (Rendered via Portal to document.body) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activePopupFolder && (
              <div
                className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby="folder-popup-title"
              >
                {/* Backdrop: Dark, partially transparent, blurred */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={closeFolderPopup}
                  className="fixed inset-0 bg-black/80 backdrop-blur-md"
                  aria-hidden="true"
                />

                {/* Floating Centered Glass Panel */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 24 }}
                  transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                  className="liquid-glass-panel relative z-10 w-full max-w-[1050px] max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-9 shadow-2xl focus:outline-none"
                  style={{
                    borderColor: `${activePopupFolder.accentColor}35`,
                    boxShadow: `0 24px 60px -12px ${activePopupFolder.accentColor}25`,
                  }}
                  tabIndex={-1}
                >
                  {/* Close Button */}
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeFolderPopup}
                    aria-label="Close folder popup (Escape)"
                    className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary outline-none"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  {/* Header: Folder Icon, Title, Badge */}
                  <div className="flex flex-wrap items-center gap-3 border-b border-[var(--glass-border)] pb-5 pr-12">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                      style={{
                        borderColor: `${activePopupFolder.accentColor}40`,
                        backgroundColor: `${activePopupFolder.accentColor}15`,
                        color: activePopupFolder.accentColor,
                      }}
                    >
                      {activePopupFolder.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h2
                          id="folder-popup-title"
                          className="font-display text-2xl sm:text-3xl font-extrabold text-foreground"
                        >
                          {activePopupFolder.label}
                        </h2>
                        <span
                          className="rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${activePopupFolder.accentColor}20`,
                            color: activePopupFolder.accentColor,
                            border: `1px solid ${activePopupFolder.accentColor}40`,
                          }}
                        >
                          {activePopupFolder.meta}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                        {activePopupFolder.description}
                      </p>
                    </div>
                  </div>

                  {/* Responsive Project Cards Grid inside Popup */}
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {activePopupFolder.projects.map((project) => (
                      <div
                        key={project.id}
                        className="liquid-glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all hover:border-primary/50"
                      >
                        <div>
                          {/* Real Project Screenshot */}
                          <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080811]">
                            <Image
                              src={project.coverImage}
                              alt={`${project.title} Preview`}
                              fill
                              sizes="(max-width: 768px) 100vw, 500px"
                              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-transparent to-transparent opacity-85" />
                            <div className="absolute left-3 top-3">
                              <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                                {project.category}
                              </span>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="mt-4">
                            <h4 className="font-display text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {project.title}
                            </h4>
                            <p className="mt-0.5 text-xs font-semibold text-secondary">
                              {project.subtitle}
                            </p>
                            <p className="mt-2 text-xs sm:text-sm font-medium text-foreground/85 leading-relaxed">
                              {project.oneLiner}
                            </p>

                            {/* Verified Tech Chips */}
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {project.tech.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-white/10 bg-[#18182D]/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground/80"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Standardized Actions: View Code | Live Demo | Case Study */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                          <div className="flex items-center gap-2">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-[#18182D] px-3.5 py-1.5 text-xs font-semibold text-foreground transition-all hover:border-primary/50"
                            >
                              <GithubIcon className="h-3.5 w-3.5" />
                              <span>Code</span>
                            </a>

                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-secondary/40 bg-secondary/15 px-3.5 py-1.5 text-xs font-semibold text-secondary transition-all hover:bg-secondary/25"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                <span>Demo</span>
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              closeFolderPopup()
                              onSelectCaseStudy(project)
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-md transition-all hover:brightness-110"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Case Study</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}
