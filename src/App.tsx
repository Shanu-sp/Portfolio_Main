import { motion } from 'framer-motion'
import { Sun, Moon, Terminal, Shield, Sparkles, LayoutGrid } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { SectionWrapper } from '@/components/SectionWrapper'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text transition-colors duration-300 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-brand-surface/75 border-b border-brand-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 font-heading font-bold text-xl tracking-tight">
            <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
              Shanu P
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-brand-surface border border-brand-border text-brand-text shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-brand-secondary" />
            )}
          </motion.button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Area */}
        <SectionWrapper className="flex flex-col items-center text-center space-y-6 pt-12 md:pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Design System Activated</span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Modern Portfolio Design System for{' '}
            <span className="bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary bg-clip-text text-transparent animate-gradient">
              Shanu P
            </span>
          </h1>

          <p className="text-brand-muted text-base md:text-lg max-w-xl leading-relaxed">
            Welcome to your new developer portfolio! This theme is styled using the custom{' '}
            <span className="text-brand-primary font-semibold">Midnight Aurora</span> palette, running React,
            TypeScript, and Tailwind CSS v4.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-xl bg-brand-primary text-white font-semibold shadow-lg hover:shadow-brand-primary/20 transition-all cursor-pointer"
            >
              Primary Action
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-xl bg-brand-surface border border-brand-border text-brand-text font-semibold hover:bg-brand-border/10 transition-all cursor-pointer"
            >
              Secondary Action
            </motion.button>
          </div>
        </SectionWrapper>

        {/* Tokens & Colors Demo Section */}
        <SectionWrapper delay={0.2} className="border-t border-brand-border">
          <div className="text-center max-w-lg mx-auto mb-12 space-y-2">
            <h2 className="text-3xl font-bold">Theme Tokens & Colors</h2>
            <p className="text-brand-muted text-sm">
              Verify that the colors toggle dynamically and scale components flawlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Color Swatch Card 1 */}
            <div className="p-6 rounded-brand bg-brand-surface border border-brand-border shadow-brand hover:shadow-brand-hover transition-all duration-300 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-md">
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Brand Primary</h3>
              <p className="text-brand-muted text-sm">
                Used for main headings, highlights, CTAs, and active navigation nodes.
              </p>
              <div className="h-6 rounded bg-brand-primary w-full opacity-90" />
            </div>

            {/* Color Swatch Card 2 */}
            <div className="p-6 rounded-brand bg-brand-surface border border-brand-border shadow-brand hover:shadow-brand-hover transition-all duration-300 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-secondary flex items-center justify-center text-white shadow-md">
                <LayoutGrid className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Brand Secondary</h3>
              <p className="text-brand-muted text-sm">
                Used for gradient blending, supplementary components, and subtle interactive visual states.
              </p>
              <div className="h-6 rounded bg-brand-secondary w-full opacity-90" />
            </div>

            {/* Color Swatch Card 3 */}
            <div className="p-6 rounded-brand bg-brand-surface border border-brand-border shadow-brand hover:shadow-brand-hover transition-all duration-300 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-accent flex items-center justify-center text-white shadow-md">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Brand Accent</h3>
              <p className="text-brand-muted text-sm">
                Used for sparks of color, tags, alerts, icons, and focus outlines.
              </p>
              <div className="h-6 rounded bg-brand-accent w-full opacity-90" />
            </div>
          </div>
        </SectionWrapper>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-brand-border bg-brand-surface/40 transition-colors duration-300 text-center text-sm text-brand-muted">
        <p>© 2026 Shanu P. Design system configured successfully.</p>
      </footer>
    </div>
  )
}

export default App
