'use client'

import React from 'react'

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  className?: string
}

export function GlassCard({ children, className = '', ...props }: GlassCardProps) {
  return (
    <div
      className={`liquid-glass-card rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

