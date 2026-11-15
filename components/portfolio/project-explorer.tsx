'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/components/portfolio/theme-context'
import { portfolio, type ProjectItem } from '@/lib/portfolio-data'
import { GlassFolder, type FolderFile } from '@/components/ui/glass-folder-cards'

interface ProjectExplorerProps {
  onSelectCaseStudy: (project: ProjectItem) => void
}

export function ProjectExplorer({ onSelectCaseStudy }: ProjectExplorerProps) {
  const [openFolderId, setOpenFolderId] = useState<string | null>(null)
  const { theme } = useTheme()

  // Authentic 21st.dev Glassmorphism Folder Cards (Image 1 reference):
  // Signature bright frosted milk glass tone with soft blur, visible liquid artwork,
  // and peeking document/preview cards on both dark and light backdrops.
  const folderTone = 'light'

  // Map project ID to ProjectItem
  const projectMap = new Map<string, ProjectItem>()
  portfolio.projects.forEach((p) => projectMap.set(p.id, p))

  const handleFileSelect = (file: FolderFile) => {
    // Check if file corresponds to any project
    const matched = portfolio.projects.find(
      (p) =>
        p.title.toLowerCase() === file.name.toLowerCase() ||
        p.id.toLowerCase() === file.name.toLowerCase()
    )
    if (matched) {
      onSelectCaseStudy(matched)
    }
  }

  return (
    <div className="relative w-full overflow-hidden px-4 py-8 sm:px-6 sm:py-12">
      {/* Authentic Dotted Desk Background from 21st.dev Demo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-foreground opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1.1px, transparent 1.4px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* 3 Folders Grid matching 21st.dev demo */}
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-end justify-items-center gap-x-14 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        {/* Folder 1: AI Systems */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0 }}
          className="flex flex-col items-center"
        >
          <GlassFolder
            label="AI Systems"
            tone={folderTone}
            art="aurora"
            seed={3}
            action="none"
            appear={false}
            files={[
              { name: 'NeuroTriage', meta: 'Next.js · Multi-Agent', art: 'ember' },
              { name: 'ClaimAgent', meta: 'FastAPI · Insurance AI', art: 'dusk' },
              { name: 'System Architecture.pdf', meta: 'PDF · 1.2 MB' },
            ]}
            open={openFolderId === 'ai'}
            onOpenChange={(next) => setOpenFolderId(next ? 'ai' : null)}
            onFileSelect={handleFileSelect}
            width={340}
          />
        </motion.div>

        {/* Folder 2: Full Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="flex flex-col items-center"
        >
          <GlassFolder
            label="Full Stack"
            tone={folderTone}
            art="dusk"
            seed={7}
            action="none"
            labelPlacement="top-left"
            appear={false}
            files={[
              { name: "Agni's Capsule", meta: 'Next.js · Ledger', art: 'ember' },
              { name: 'VibeWork', meta: 'React · Live Canvas', art: 'verdant' },
              { name: 'Database Schema.sql', meta: '12 SQL Tables' },
              { name: 'Security Audit.pdf', meta: 'PDF · 320 KB' },
            ]}
            open={openFolderId === 'fullstack'}
            onOpenChange={(next) => setOpenFolderId(next ? 'fullstack' : null)}
            onFileSelect={handleFileSelect}
            width={340}
          />
        </motion.div>

        {/* Folder 3: Developer Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="flex flex-col items-center md:col-span-2 xl:col-span-1"
        >
          <GlassFolder
            label="Developer Tools"
            tone={folderTone}
            art="ember"
            seed={11}
            action="none"
            labelPlacement="top-right"
            appear={false}
            files={[
              { name: 'Core Engine v2', meta: 'WASM · 18 MB', art: 'aurora' },
              { name: 'Local Resume Checker', meta: '64 ATS Rules', art: 'verdant' },
              { name: 'Parser Benchmarks.pdf', meta: 'PDF · 4 KB' },
            ]}
            open={openFolderId === 'devtools'}
            onOpenChange={(next) => setOpenFolderId(next ? 'devtools' : null)}
            onFileSelect={handleFileSelect}
            width={340}
          />
        </motion.div>
      </div>

      {/* Micro-caption without the removed + button reference */}
      <p className="relative mt-12 text-center font-mono text-[11px] tracking-[0.18em] text-muted-foreground/80 uppercase">
        Hover to lean · Click to open
      </p>
    </div>
  )
}
