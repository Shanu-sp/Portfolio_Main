import React from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profileData } from '@/data/portfolioData'

export const Footer: React.FC = () => {
  // Smooth scroll back to top
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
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
    <footer className="py-12 border-t border-brand-border/40 bg-brand-surface/20 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Copyright */}
        <div className="text-sm text-brand-muted text-center md:text-left font-sans">
          <p>© {new Date().getFullYear()} Shanu P. All rights reserved.</p>
        </div>

        {/* Social Icons Stack */}
        <div className="flex items-center space-x-4">
          {profileData.socials
            .filter((social) => social.platform !== 'phone')
            .map((social) => (
              <motion.a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-lg bg-brand-surface border border-brand-border text-brand-text hover:text-brand-primary transition-colors cursor-pointer"
                aria-label={social.platform}
              >
                {getSocialIcon(social.platform)}
              </motion.a>
            ))}
        </div>

        {/* Scroll To Top Action */}
        <motion.button
          onClick={handleScrollToTop}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group flex items-center space-x-2 text-xs md:text-sm text-brand-muted hover:text-brand-primary transition-colors bg-brand-surface border border-brand-border px-4 py-2.5 rounded-xl cursor-pointer shadow-sm hover:shadow-md"
          aria-label="Back to Top"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      </div>
    </footer>
  )
}
