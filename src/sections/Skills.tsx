import React from 'react'
import { motion } from 'framer-motion'
import { Code, Laptop, Server, Database, Wrench } from 'lucide-react'
import { SectionWrapper } from '@/components/SectionWrapper'
import { GlowCard } from '@/components/GlowCard'
import { skillsData } from '@/data/portfolioData'

export const Skills: React.FC = () => {
  const categories = [
    {
      key: 'languages',
      title: 'Programming Languages',
      icon: <Code className="w-5 h-5 text-brand-primary" />,
    },
    {
      key: 'frontend',
      title: 'Frontend Development',
      icon: <Laptop className="w-5 h-5 text-brand-secondary" />,
    },
    {
      key: 'backend',
      title: 'Backend Development',
      icon: <Server className="w-5 h-5 text-brand-accent" />,
    },
    {
      key: 'databases',
      title: 'Databases & ORM',
      icon: <Database className="w-5 h-5 text-amber-500" />,
    },
    {
      key: 'tools-practices',
      title: 'Dev Practices & Tools',
      icon: <Wrench className="w-5 h-5 text-emerald-500" />,
    },
  ]

  // Filter skills by category key
  const getSkillsForCategory = (key: string) => {
    if (key === 'tools-practices') {
      return skillsData.filter((s) => s.category === 'tools' || s.category === 'practices')
    }
    return skillsData.filter((s) => s.category === key)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  }

  return (
    <SectionWrapper id="skills" className="border-t border-brand-border/40">
      <div className="space-y-12">
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <span className="text-brand-primary text-sm font-semibold tracking-wider uppercase">
            Technical Stack
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Skills & Expertise
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-brand-primary to-brand-accent rounded-full mx-auto" />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {categories.map((cat) => {
            const catSkills = getSkillsForCategory(cat.key)
            return (
              <motion.div
                key={cat.key}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="transition-all duration-300 h-full"
              >
                <GlowCard className="p-6 flex flex-col justify-between h-full">
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center space-x-3 pb-6 border-b border-brand-border/60 mb-6">
                      <div className="p-2.5 rounded-lg bg-brand-bg border border-brand-border/50">
                        {cat.icon}
                      </div>
                      <h3 className="text-lg font-bold text-brand-text font-heading">
                        {cat.title}
                      </h3>
                    </div>

                    {/* Skills Tag Pills */}
                    <div className="flex flex-wrap gap-2.5">
                      {catSkills.map((skill) => (
                        <motion.span
                          key={skill.name}
                          whileHover={{ y: -2, borderColor: 'var(--primary)', scale: 1.02 }}
                          className="px-3.5 py-1.5 rounded-lg bg-brand-bg border border-brand-border/80 text-brand-text text-sm font-medium transition-colors cursor-default select-none shadow-sm hover:shadow-brand-primary/5"
                        >
                          {skill.name}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Skills;
