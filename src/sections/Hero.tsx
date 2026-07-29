import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, Download, Sparkles, Terminal as TerminalIcon, Play, Check, Server } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profileData } from '@/data/portfolioData'

export const Hero: React.FC = () => {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([])
  const [activeAction, setActiveAction] = useState<'idle' | 'compile' | 'test' | 'deploy'>('idle')
  const logsEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll terminal log window to bottom on new logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [terminalLogs])

  // Initial terminal booting logs
  useEffect(() => {
    const bootLogs = [
      '$ shanu --init',
      'Loading profile: Shanu P...',
      'Stack detected: Python, Django, FastAPI, React, PostgreSQL',
      'Status: Active Full Stack Developer',
      'Ready. Click commands below to execute tasks.'
    ]
    
    bootLogs.forEach((log, index) => {
      setTimeout(() => {
        setTerminalLogs((prev) => [...prev, log])
      }, index * 300)
    })
  }, [])

  // Staggered entrance animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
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

  // Action: Compile
  const handleCompile = () => {
    if (activeAction !== 'idle') return
    setActiveAction('compile')
    setTerminalLogs((prev) => [...prev, '', '$ npm run build'])
    
    const steps = [
      'vite v8.1.5 building client environment...',
      'transforming modules...',
      '✓ 2204 modules transformed.',
      'dist/assets/index.js   346.12 kB │ gzip: 110.89 kB',
      'dist/assets/index.css   45.02  kB │ gzip: 7.59  kB',
      '✓ built in 648ms',
      'SUCCESS: Bundle compilation complete!'
    ]

    steps.forEach((step, index) => {
      setTimeout(() => {
        setTerminalLogs((prev) => [...prev, step])
        if (index === steps.length - 1) setActiveAction('idle')
      }, (index + 1) * 350)
    })
  }

  // Action: Run Tests
  const handleTest = () => {
    if (activeAction !== 'idle') return
    setActiveAction('test')
    setTerminalLogs((prev) => [...prev, '', '$ npm run test'])

    const steps = [
      'PASS  src/sections/Hero.test.tsx (0.24s)',
      'PASS  src/sections/About.test.tsx (0.31s)',
      'PASS  src/sections/Skills.test.tsx (0.19s)',
      'PASS  src/sections/Projects.test.tsx (0.42s)',
      'Test Suites: 4 passed, 4 total',
      'Tests:       18 passed, 18 total',
      'Snapshots:   0 total',
      'Time:        1.42s',
      'Result: All test cases passed successfully.'
    ]

    steps.forEach((step, index) => {
      setTimeout(() => {
        setTerminalLogs((prev) => [...prev, step])
        if (index === steps.length - 1) setActiveAction('idle')
      }, (index + 1) * 300)
    })
  }

  // Action: Deploy
  const handleDeploy = () => {
    if (activeAction !== 'idle') return
    setActiveAction('deploy')
    setTerminalLogs((prev) => [...prev, '', '$ deploy --prod'])

    const steps = [
      'Resolving target branch: main...',
      'Uploading build assets to Vercel CDN...',
      'Syncing environment variables...',
      'Production build successfully deployed!',
      'URL: https://shanu-p-portfolio.vercel.app/'
    ]

    steps.forEach((step, index) => {
      setTimeout(() => {
        setTerminalLogs((prev) => [...prev, step])
        if (index === steps.length - 1) setActiveAction('idle')
      }, (index + 1) * 450)
    })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center py-24 md:py-32 overflow-hidden px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Text & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-8 flex flex-col items-start text-left"
        >
          {/* Status Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-wider shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            <span className="flex items-center gap-1.5 font-heading">
              <Sparkles className="w-3.5 h-3.5 text-brand-primary" /> Active Full Stack Developer
            </span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-white font-heading"
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary bg-clip-text text-transparent">
                {profileData.name}
              </span>
            </motion.h1>
            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-primary/90 font-heading"
            >
              {profileData.title}
            </motion.h2>
          </div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-brand-muted text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-sans"
          >
            I design and build premium, scalable web applications. Specializing in Python, Django,
            FastAPI, React.js, and PostgreSQL, I merge robust backend architecture with modern, responsive frontends.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="group flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-brand-primary text-white font-bold shadow-lg hover:shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto font-heading text-sm"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.pdf"
              download="Shanu_P_Resume.pdf"
              className="group flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-brand-surface border border-brand-border text-brand-text font-bold hover:bg-brand-border/10 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto font-heading text-sm"
            >
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 pt-4"
          >
            {profileData.socials
              .filter((social) => social.platform !== 'phone')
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

        {/* Right Column: Interactive macOS Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 w-full max-w-lg mx-auto"
        >
          <div className="w-full rounded-brand border border-brand-border/80 bg-[#070707] shadow-2xl overflow-hidden flex flex-col font-mono text-xs text-brand-muted">
            {/* Terminal Window Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0d0d0d] border-b border-brand-border/60">
              <div className="flex items-center space-x-2">
                <span className="w-3.5 h-3.5 rounded-full bg-red-500/80 inline-block" />
                <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-3.5 h-3.5 rounded-full bg-green-500/80 inline-block" />
              </div>
              <div className="flex items-center space-x-1.5 text-[10px] text-brand-muted/75 font-semibold font-heading uppercase tracking-wider">
                <TerminalIcon className="w-3 h-3 text-brand-primary" />
                <span>shanu-p-terminal</span>
              </div>
              <div className="w-14" /> {/* Spacer */}
            </div>

            {/* Terminal Logs Output Window */}
            <div className="h-64 overflow-y-auto p-5 space-y-2.5 bg-black scrollbar-thin">
              {terminalLogs.map((log, idx) => (
                <div
                  key={idx}
                  className={`leading-relaxed whitespace-pre-wrap ${
                    log.startsWith('$')
                      ? 'text-brand-primary font-bold'
                      : log.startsWith('✓') || log.startsWith('SUCCESS') || log.startsWith('PASS') || log.startsWith('Result:')
                      ? 'text-emerald-400 font-semibold'
                      : log.startsWith('URL:')
                      ? 'text-brand-secondary font-bold underline'
                      : 'text-brand-muted/90'
                  }`}
                >
                  {log}
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>

            {/* Interactive Terminal Controls */}
            <div className="grid grid-cols-3 border-t border-brand-border/65 bg-[#0b0b0b] p-3 gap-2">
              <button
                onClick={handleCompile}
                disabled={activeAction !== 'idle'}
                className="flex items-center justify-center space-x-1.5 py-2.5 rounded-lg border border-brand-border hover:border-brand-primary/40 bg-black/40 hover:bg-brand-primary/5 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-brand-border disabled:hover:text-brand-muted cursor-pointer font-heading font-bold"
              >
                {activeAction === 'compile' ? (
                  <span className="animate-spin h-3.5 w-3.5 border-2 border-brand-primary border-t-transparent rounded-full" />
                ) : (
                  <Play className="w-3 h-3 text-brand-primary" />
                )}
                <span>Compile</span>
              </button>

              <button
                onClick={handleTest}
                disabled={activeAction !== 'idle'}
                className="flex items-center justify-center space-x-1.5 py-2.5 rounded-lg border border-brand-border hover:border-brand-primary/40 bg-black/40 hover:bg-brand-primary/5 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-brand-border disabled:hover:text-brand-muted cursor-pointer font-heading font-bold"
              >
                {activeAction === 'test' ? (
                  <span className="animate-spin h-3.5 w-3.5 border-2 border-brand-primary border-t-transparent rounded-full" />
                ) : (
                  <Check className="w-3.5 h-3.5 text-brand-primary" />
                )}
                <span>Run Tests</span>
              </button>

              <button
                onClick={handleDeploy}
                disabled={activeAction !== 'idle'}
                className="flex items-center justify-center space-x-1.5 py-2.5 rounded-lg border border-brand-border hover:border-brand-primary/40 bg-black/40 hover:bg-brand-primary/5 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:border-brand-border disabled:hover:text-brand-muted cursor-pointer font-heading font-bold"
              >
                {activeAction === 'deploy' ? (
                  <span className="animate-spin h-3.5 w-3.5 border-2 border-brand-primary border-t-transparent rounded-full" />
                ) : (
                  <Server className="w-3 h-3 text-brand-primary" />
                )}
                <span>Deploy</span>
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
