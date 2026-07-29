import React from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, Download, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profileData } from '@/data/portfolioData'

export const Hero: React.FC = () => {
  // Staggered entrance animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.215, 0.61, 0.355, 1] as const },
    },
  }

  // Smooth scroll helper for the projects button
  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault()
    const element = document.getElementById('projects')
    if (element) {
      const offset = 80 // Sticky header height
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  // Map social platforms to icons
  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'github':
        return <FaGithub className="w-5 h-5" />
      case 'linkedin':
        return <FaLinkedin className="w-5 h-5" />
      case 'email':
        return <Mail className="w-5 h-5" />
      default:
        return null
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] md:min-h-screen w-full flex items-center justify-center overflow-hidden bg-brand-bg px-6 md:px-12 pt-20"
    >
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] dark:opacity-[0.15] pointer-events-none" />

      {/* Background Gradient Glow Blobs */}
      <motion.div
        animate={{
          y: [0, 25, 0],
          x: [0, 15, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[10%] left-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-brand-primary/10 rounded-full blur-[100px] md:blur-[130px] pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, -25, 0],
          x: [0, -15, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute bottom-[10%] right-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-brand-secondary/10 rounded-full blur-[100px] md:blur-[130px] pointer-events-none"
      />

      {/* Main Hero Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center space-y-8"
      >
        {/* Status Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold uppercase tracking-wider shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
          </span>
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-brand-primary" /> Active Full Stack Developer
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl"
        >
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary bg-clip-text text-transparent">
            {profileData.name}
          </span>
        </motion.h1>

        {/* Role Sub-heading */}
        <motion.h2
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-secondary font-heading"
        >
          {profileData.title}
        </motion.h2>

        {/* Short tagline */}
        <motion.p
          variants={itemVariants}
          className="text-brand-muted text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed font-sans"
        >
          I design and build premium, scalable web applications. Specializing in Python, Django,
          FastAPI, React.js, and PostgreSQL, I merge robust backend architecture with modern, responsive frontends.
        </motion.p>

        {/* Action Buttons (CTAs) */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto"
        >
          <a
            href="#projects"
            onClick={handleScrollToProjects}
            className="group flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl bg-brand-primary text-white font-semibold shadow-lg hover:shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/resume.pdf"
            download="Shanu_P_Resume.pdf"
            className="group flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl bg-brand-surface border border-brand-border text-brand-text font-semibold hover:bg-brand-border/10 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto"
          >
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            <span>Download Resume</span>
          </a>
        </motion.div>

        {/* Social Icons row */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-5 pt-8"
        >
          {profileData.socials
            .filter((social) => social.platform !== 'phone') // Skip phone in hero socials
            .map((social) => (
              <motion.a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-3.5 rounded-xl bg-brand-surface border border-brand-border text-brand-text hover:text-brand-primary hover:border-brand-primary/50 shadow-sm hover:shadow-md transition-all cursor-pointer"
                aria-label={social.platform}
              >
                {getSocialIcon(social.platform)}
              </motion.a>
            ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
