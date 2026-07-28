import React from 'react'
import { motion } from 'framer-motion'
import { Code, Laptop, Server, Database, Wrench } from 'lucide-react'
import { SectionWrapper } from '@/components/SectionWrapper'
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
                whileHover={{ y: -4, borderColor: 'var(--primary)' }}
                className="p-6 rounded-brand bg-brand-surface border border-brand-border shadow-brand hover:shadow-brand-hover transition-all duration-300 flex flex-col justify-between"
              >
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

                  {/* Skills Progress Bars */}
                  <div className="space-y-5">
                    {catSkills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold text-brand-text/90">
                            {skill.name}
                          </span>
                          <span className="text-xs text-brand-primary font-bold">
                            {skill.proficiency}%
                          </span>
                        </div>
                        {/* Progress Track */}
                        <div className="w-full h-2 bg-brand-bg rounded-full overflow-hidden border border-brand-border/30">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.proficiency}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
                            className="h-full bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default Skills
