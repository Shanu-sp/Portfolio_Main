import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/sections/Hero'
import { Footer } from '@/components/Footer'

// Lazy loaded below-the-fold sections
const About = lazy(() => import('@/sections/About'))
const Skills = lazy(() => import('@/sections/Skills'))
const Projects = lazy(() => import('@/sections/Projects'))
const Experience = lazy(() => import('@/sections/Experience'))
const Contact = lazy(() => import('@/sections/Contact'))

// Skeleton screen fallback for lazy sections
const SectionSkeleton = () => (
  <div className="w-full min-h-[350px] py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto flex items-center justify-center">
    <div className="animate-pulse w-full h-[250px] bg-brand-surface border border-brand-border/60 rounded-brand opacity-60 flex flex-col justify-between p-8">
      <div className="space-y-4">
        <div className="h-6 bg-brand-border/50 rounded-full w-1/4" />
        <div className="h-10 bg-brand-border/50 rounded-full w-1/2" />
      </div>
      <div className="h-24 bg-brand-border/30 rounded-xl w-full" />
    </div>
  </div>
)

function App() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="min-h-screen bg-brand-bg text-brand-text transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-[-5%] left-[-10%] w-[60%] h-[60%] bg-brand-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[-10%] w-[60%] h-[60%] bg-brand-secondary/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        
        {/* 1. HERO SECTION */}
        <Hero />

        {/* 2. ABOUT SECTION */}
        <Suspense fallback={<SectionSkeleton />}>
          <About />
        </Suspense>

        {/* 3. SKILLS SECTION */}
        <Suspense fallback={<SectionSkeleton />}>
          <Skills />
        </Suspense>

        {/* 4. PROJECTS SECTION */}
        <Suspense fallback={<SectionSkeleton />}>
          <Projects />
        </Suspense>

        {/* 5. EXPERIENCE SECTION */}
        <Suspense fallback={<SectionSkeleton />}>
          <Experience />
        </Suspense>

        {/* 6. CONTACT SECTION */}
        <Suspense fallback={<SectionSkeleton />}>
          <Contact />
        </Suspense>

      </main>

      {/* Footer */}
      <Footer />
    </motion.div>
  )
}

export default App
