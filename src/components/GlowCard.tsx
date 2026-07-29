import React, { useRef } from 'react'
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion'

interface GlowCardProps {
  children: React.ReactNode
  className?: string
}

export const GlowCard: React.FC<GlowCardProps> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement>(null)
  
  // Motion values for tracking cursor relative to card bounds
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const { left, top } = cardRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - left)
    mouseY.set(e.clientY - top)
  }

  // Spotlight background radial template
  const backgroundSpotlight = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(var(--spotlight-rgb), 0.08), transparent 80%)`
  
  // Spotlight border mask template for Webkit compatibility
  const borderSpotlightMask = useMotionTemplate`radial-gradient(150px circle at ${mouseX}px ${mouseY}px, black, transparent)`

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden rounded-brand border border-brand-border bg-brand-surface shadow-brand hover:shadow-brand-hover transition-colors duration-300 group ${className}`}
    >
      {/* 1. Background Soft Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: backgroundSpotlight }}
      />

      {/* 2. Border Radial Light Glow Ring */}
      <motion.div
        className="pointer-events-none absolute -inset-px z-10 rounded-brand opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-brand-primary"
        style={{
          WebkitMaskImage: borderSpotlightMask,
          maskImage: borderSpotlightMask,
        }}
      />

      {/* 3. Card Contents */}
      <div className="relative z-20 h-full">{children}</div>
    </div>
  )
}
