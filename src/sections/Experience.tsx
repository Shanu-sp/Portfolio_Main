import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'
import { SectionWrapper } from '@/components/SectionWrapper'
import { experienceData } from '@/data/portfolioData'

export const Experience: React.FC = () => {
  // Variants for scroll-reveal animations
  const timelineItemVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.65,
        ease: 'easeOut' as const,
        delay: index * 0.2,
      },
    }),
  }

  return (
    <SectionWrapper id="experience" className="border-t border-brand-border/40">
      <div className="space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="text-brand-primary text-sm font-semibold tracking-wider uppercase">
            Professional History
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Work Experience
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-brand-primary to-brand-accent rounded-full mx-auto" />
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative pl-8 md:pl-12 ml-2 sm:ml-4 md:ml-8 py-2">
          {/* Animated Line Draw Track */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-brand-primary via-brand-accent to-brand-secondary origin-top rounded-full"
          />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <motion.div
                key={exp.id}
                custom={index}
                variants={timelineItemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative space-y-4"
              >
                {/* Timeline Pulsing Circle Indicator */}
                <span className="absolute left-[-32px] md:left-[-48px] top-1.5 flex h-4 w-4 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-50"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-primary border-4 border-brand-bg"></span>
                </span>

                {/* Job Card */}
                <div className="p-6 md:p-8 rounded-brand bg-brand-surface border border-brand-border shadow-brand hover:shadow-brand-hover hover:border-brand-primary/30 transition-all duration-300 space-y-4">
                  {/* Job Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 pb-4 border-b border-brand-border/60">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Briefcase className="w-5 h-5 text-brand-primary" />
                        <h3 className="text-xl md:text-2xl font-extrabold text-brand-text leading-tight font-heading">
                          {exp.role}
                        </h3>
                      </div>
                      <p className="text-brand-secondary font-bold text-sm md:text-base">
                        {exp.company}
                      </p>
                    </div>

                    {/* Metadata (Period / Location) */}
                    <div className="flex flex-wrap md:flex-col md:items-end gap-3 text-xs md:text-sm text-brand-muted font-medium">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="w-4 h-4 text-brand-primary" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="w-4 h-4 text-brand-primary" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bulleted Job Details */}
                  <ul className="space-y-3 pt-2">
                    {exp.description.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start space-x-3 text-brand-text/90 text-sm md:text-base leading-relaxed font-sans">
                        <span className="text-brand-primary mt-1.5 select-none font-bold text-xs">
                          ▸
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Experience
