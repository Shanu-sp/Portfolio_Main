import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Layers, Terminal, Award, CheckCircle } from 'lucide-react'
import { SectionWrapper } from '@/components/SectionWrapper'
import { GlowCard } from '@/components/GlowCard'
import { profileData } from '@/data/portfolioData'

export const About: React.FC = () => {
  const leftColumnVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  }

  const rightColumnVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const, delay: 0.15 },
    },
  }

  const statCardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  }

  const stats = [
    {
      icon: <Briefcase className="w-6 h-6 text-brand-primary" />,
      title: 'Active Role',
      value: 'ERP Developer',
      desc: 'Bheemverse Innovation',
    },
    {
      icon: <Layers className="w-6 h-6 text-brand-secondary" />,
      title: 'Projects Shipped',
      value: '4+ Completed',
      desc: 'E-commerce, IoT, UI Clones',
    },
    {
      icon: <Terminal className="w-6 h-6 text-brand-accent" />,
      title: 'Core Stack',
      value: 'Python & React',
      desc: 'FastAPI, Django, Postgres',
    },
    {
      icon: <Award className="w-6 h-6 text-amber-500" />,
      title: 'Credentials',
      value: '2 Certifications',
      desc: 'IPCS Global Fullstack & Auto',
    },
  ]

  return (
    <SectionWrapper id="about" className="border-t border-brand-border/40">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Bio & Strengths */}
        <motion.div
          variants={leftColumnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="space-y-3">
            <span className="text-brand-primary text-sm font-semibold tracking-wider uppercase">
              Who I Am
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              About Me
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-brand-primary to-brand-accent rounded-full" />
          </div>

          <p className="text-brand-muted text-base md:text-lg leading-relaxed font-sans">
            {profileData.summary}
          </p>

          <p className="text-brand-muted text-base md:text-lg leading-relaxed font-sans">
            Proficient in **AI-driven agentic software engineering**, I incorporate advanced developer workflows into planning, feature implementation, and codebase analysis, maintaining clean enterprise coding standards.
          </p>

          {/* Core Strengths Bullet Points */}
          <div className="space-y-3 pt-2">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-brand-text text-sm md:text-base">Enterprise ERP Contributor</h4>
                <p className="text-brand-muted text-xs md:text-sm">Developed and enhanced HR, project management, and sales modules.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-brand-text text-sm md:text-base">Full-Stack Capability</h4>
                <p className="text-brand-muted text-xs md:text-sm">Python, Django, FastAPI backend coupled with custom React JS interfaces.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-brand-text text-sm md:text-base">AI-Native Engineering</h4>
                <p className="text-brand-muted text-xs md:text-sm">Skilled in AI-assisted debugging, requirement analysis, and rapid prototyping.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Statistics Grid */}
        <motion.div
          variants={rightColumnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={statCardVariants}
              whileHover={{ y: -5 }}
              className="transition-all duration-300 h-full"
            >
              <GlowCard className="p-6 flex flex-col justify-between space-y-4 h-full">
                <div className="p-3 w-fit rounded-xl bg-brand-bg border border-brand-border/60">
                  {stat.icon}
                </div>
                <div className="space-y-1">
                  <span className="text-brand-muted text-xs uppercase font-semibold tracking-wider">
                    {stat.title}
                  </span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-brand-text">
                    {stat.value}
                  </h3>
                  <p className="text-brand-muted text-xs font-medium">
                    {stat.desc}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default About
