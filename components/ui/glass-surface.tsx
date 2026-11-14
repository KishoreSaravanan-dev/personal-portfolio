'use client'

import React from 'react'

export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  className?: string
}

export function GlassSurface({ children, className = '', ...props }: GlassSurfaceProps) {
  return (
    <div
      className={`liquid-glass-surface rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

