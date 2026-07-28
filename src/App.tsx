import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Skills } from '@/sections/Skills'
import { Projects } from '@/sections/Projects'
import { Experience } from '@/sections/Experience'
import { Contact } from '@/sections/Contact'
import { Footer } from '@/components/Footer'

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
        <About />

        {/* 3. SKILLS SECTION */}
        <Skills />

        {/* 4. PROJECTS SECTION */}
        <Projects />

        {/* 5. EXPERIENCE SECTION */}
        <Experience />

        {/* 6. CONTACT SECTION */}
        <Contact />

      </main>

      {/* Footer */}
      <Footer />
    </motion.div>
  )
}

export default App
