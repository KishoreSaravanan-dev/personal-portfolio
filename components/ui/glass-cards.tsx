'use client'

import React, { useRef } from 'react'

interface CardProps {
  id: number | string
  title: string
  description: string
  index: number
  totalCards: number
  color: string
}

export const GlassCard: React.FC<CardProps> = ({
  title,
  description,
  index,
  totalCards,
  color,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="sticky top-0 flex min-h-screen items-center justify-center py-8"
    >
      <div
        ref={cardRef}
        style={{
          top: `calc(-4vh + ${index * 20}px)`,
        }}
        className="relative w-[90%] max-w-2xl rounded-3xl p-[2px] transition-transform duration-300 sm:w-[75%]"
      >
        {/* Glow border */}
        <div
          className="absolute -inset-[2px] rounded-[26px] opacity-75 blur-sm"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, ${color} 90deg, transparent 180deg, ${color} 270deg, transparent 360deg)`,
          }}
        />

        {/* Card Body */}
        <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 bg-[#111121]/90 p-8 shadow-2xl backdrop-blur-2xl">
          {/* Glass reflection */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[24px] bg-gradient-to-b from-white/10 to-transparent" />

          <div>
            <span
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: `${color}20`,
                color: color,
                border: `1px solid ${color}40`,
              }}
            >
              Project {index + 1} of {totalCards}
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-muted-foreground">
            <span>Interactive Glass Architecture</span>
            <span className="font-mono text-primary">0{index + 1}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
