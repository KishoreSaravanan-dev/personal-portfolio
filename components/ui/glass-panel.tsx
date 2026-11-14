'use client'

import React from 'react'

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  className?: string
}

export function GlassPanel({ children, className = '', ...props }: GlassPanelProps) {
  return (
    <div
      className={`liquid-glass-panel rounded-3xl ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

// Keep backwards-compatible exports for existing imports
export { GlassSurface } from './glass-surface'
export { GlassCard } from './glass-card'

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
  className?: string
}

export function GlassButton({ children, className = '', ...props }: GlassButtonProps) {
  return (
    <button
      className={`liquid-glass-button rounded-full px-5 py-2.5 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-primary outline-none ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
