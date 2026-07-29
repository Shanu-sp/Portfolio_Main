import React, { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'

export const BackgroundCanvas: React.FC = () => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth springs for tracking speed damping
  const springConfig = { damping: 50, stiffness: 200, mass: 0.8 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Custom inline radial spotlight template that binds dynamically to our spring position
  const backgroundSpotlight = useMotionTemplate`radial-gradient(550px circle at ${springX}px ${springY}px, rgba(var(--spotlight-rgb), 0.08), transparent 70%)`

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-brand-bg transition-colors duration-300">
      {/* 1. Subtle Micro-Grid Sheet */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] mix-blend-normal" />

      {/* 2. Floating Morphing Aurora Orbs */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[-5%] left-[5%] w-[35vw] h-[35vw] max-w-[450px] rounded-full bg-brand-primary/6 blur-[90px]"
      />

      <motion.div
        animate={{
          x: [0, -60, 80, 0],
          y: [0, 60, -30, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[10%] right-[-5%] w-[40vw] h-[40vw] max-w-[500px] rounded-full bg-brand-secondary/6 blur-[100px]"
      />

      {/* 3. Mouse-Following Interactive Spotlight */}
      <motion.div
        className="absolute inset-0 z-10 hidden md:block"
        style={{ background: backgroundSpotlight }}
      />
    </div>
  )
}
