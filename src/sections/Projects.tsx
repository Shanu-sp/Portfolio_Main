import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Laptop, Activity, Wind, ExternalLink } from 'lucide-react'
import { FaGithub, FaInstagram } from 'react-icons/fa'
import { SectionWrapper } from '@/components/SectionWrapper'
import { GlowCard } from '@/components/GlowCard'
import { projectsData } from '@/data/portfolioData'

export const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'system' | 'clone'>('all')

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'system', label: 'IoT & Systems' },
    { id: 'clone', label: 'UI Clones' },
  ] as const

  // Filter projects based on the active tab
  const filteredProjects = projectsData.filter((project) => {
    if (activeTab === 'all') return true
    return project.category === activeTab
  })

  // Get matching card styles and icons for each project category/id
  const getProjectDesign = (id: string) => {
    switch (id) {
      case 'shoestore':
        return {
          gradient: 'from-orange-500 to-amber-600',
          icon: <ShoppingBag className="w-8 h-8 text-white" />,
        }
      case 'portfolio':
        return {
          gradient: 'from-emerald-500 to-teal-600',
          icon: <Laptop className="w-8 h-8 text-white" />,
        }
      case 'instagram-clone':
        return {
          gradient: 'from-pink-500 to-indigo-600',
          icon: <FaInstagram className="w-8 h-8 text-white" />,
        }
      case 'air-quality':
        return {
          gradient: 'from-cyan-500 to-emerald-600',
          icon: <Wind className="w-8 h-8 text-white" />,
        }
      default:
        return {
          gradient: 'from-brand-primary to-brand-secondary',
          icon: <Activity className="w-8 h-8 text-white" />,
        }
    }
  }

  // Animation variants
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  }

  const imageHoverVariants = {
    hover: { scale: 1.06, transition: { duration: 0.4, ease: 'easeInOut' as const } },
  }

  return (
    <SectionWrapper id="projects" className="border-t border-brand-border/40">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="text-brand-primary text-sm font-semibold tracking-wider uppercase">
            My Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-brand-primary to-brand-accent rounded-full mx-auto" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 relative cursor-pointer ${
                  isActive ? 'text-white' : 'text-brand-muted hover:text-brand-text bg-brand-surface/30 border border-brand-border/40'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabBg"
                    className="absolute inset-0 bg-brand-primary rounded-xl -z-10 shadow-lg shadow-brand-primary/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const design = getProjectDesign(project.id)
              return (
                <motion.div
                  key={project.id}
                  layout
                  variants={cardVariants}
                  whileHover="hover"
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className="transition-all duration-300 h-full"
                >
                  <GlowCard className="overflow-hidden flex flex-col justify-between h-full">
                    <div>
                      {/* Visual Card Banner Header */}
                      <div className="relative h-48 w-full overflow-hidden bg-slate-950 border-b border-brand-border/60">
                        <div className="absolute inset-0 bg-grid-pattern opacity-[0.2] pointer-events-none" />
                        {/* Gradient Backdrop Glow */}
                        <motion.div
                          variants={imageHoverVariants}
                          className={`absolute inset-0 bg-gradient-to-br ${design.gradient} opacity-85 transition-opacity group-hover:opacity-95 flex items-center justify-center`}
                        >
                          <div className="p-5 rounded-full bg-slate-950/20 backdrop-blur-sm border border-white/10 shadow-lg">
                            {design.icon}
                          </div>
                        </motion.div>
                      </div>

                      {/* Card Content Details */}
                      <div className="p-6 md:p-8 space-y-4">
                        <h3 className="text-2xl font-bold text-brand-text group-hover:text-brand-primary transition-colors font-heading leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-brand-muted text-sm leading-relaxed min-h-[3.75rem] font-sans">
                          {project.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-2 pt-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md bg-brand-bg border border-brand-border/65 text-brand-primary text-xs font-semibold uppercase tracking-wider"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Actions Footer Links */}
                    <div className="px-6 md:px-8 pb-6 md:pb-8 pt-4 flex items-center gap-4">
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center space-x-2 text-sm text-brand-text hover:text-brand-primary transition-colors bg-brand-bg hover:bg-brand-border/20 border border-brand-border/60 px-4 py-2 rounded-lg cursor-pointer font-semibold shadow-sm"
                        >
                          <FaGithub className="w-4 h-4" />
                          <span>Source Code</span>
                        </motion.a>
                      )}
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center space-x-2 text-sm text-white bg-brand-primary hover:bg-brand-primary/95 hover:shadow-lg hover:shadow-brand-primary/20 transition-all px-4 py-2 rounded-lg cursor-pointer font-semibold"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-4 h-4" />
                        </motion.a>
                      )}
                    </div>
                  </GlowCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Projects;
