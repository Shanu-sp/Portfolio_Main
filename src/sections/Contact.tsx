import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SectionWrapper } from '@/components/SectionWrapper'
import { profileData } from '@/data/portfolioData'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)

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

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  // Validate form fields
  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {}
    
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address'
    }
    
    if (!formData.subject.trim()) {
      tempErrors.subject = 'Subject is required'
    }
    
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long'
    }

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      const response = await fetch('https://formspree.io/f/xzdnrnel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSent(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        // Auto close success popup after 5 seconds
        setTimeout(() => setIsSent(false), 5000)
      } else {
        const data = await response.json()
        alert(data.errors?.[0]?.message || data.error || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      console.error('Error submitting form:', err)
      alert('An error occurred. Please check your internet connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <SectionWrapper id="contact" className="border-t border-brand-border/40 relative">
      {/* Dynamic Success Popup Alert */}
      <AnimatePresence>
        {isSent && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-4 rounded-xl shadow-xl flex items-center space-x-3 border border-emerald-400 max-w-md w-[90%]"
          >
            <CheckCircle className="w-6 h-6 flex-shrink-0" />
            <div>
              <h4 className="font-bold">Message Sent!</h4>
              <p className="text-xs opacity-90">Thank you, Shanu will get back to you shortly.</p>
            </div>
            <button onClick={() => setIsSent(false)} className="ml-auto text-sm font-semibold opacity-85 hover:opacity-100 cursor-pointer">
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Contact Cards & Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="text-brand-primary text-sm font-semibold tracking-wider uppercase">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Let's Connect
            </h2>
            <div className="h-1 w-16 bg-gradient-to-r from-brand-primary to-brand-accent rounded-full" />
          </div>

          <p className="text-brand-muted leading-relaxed font-sans text-base md:text-lg">
            Have a project in mind, want to discuss ERP application workflows, or just want to connect? 
            Fill out the form or reach out through my direct contact coordinates below!
          </p>

          {/* Cards Stack */}
          <div className="space-y-4 pt-4">
            {/* Email Card */}
            <div className="flex items-center space-x-4 p-4 rounded-xl bg-brand-surface border border-brand-border shadow-sm">
              <div className="p-3 rounded-lg bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-brand-muted font-bold uppercase tracking-wider block">Email Me</span>
                <a href={`mailto:${profileData.email}`} className="text-brand-text hover:text-brand-primary font-semibold transition-colors text-sm sm:text-base">
                  {profileData.email}
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="flex items-center space-x-4 p-4 rounded-xl bg-brand-surface border border-brand-border shadow-sm">
              <div className="p-3 rounded-lg bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-brand-muted font-bold uppercase tracking-wider block">Call Me</span>
                <a href={profileData.socials.find((s) => s.platform === 'phone')?.url} className="text-brand-text hover:text-brand-secondary font-semibold transition-colors text-sm sm:text-base">
                  {profileData.phone}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="flex items-center space-x-4 p-4 rounded-xl bg-brand-surface border border-brand-border shadow-sm">
              <div className="p-3 rounded-lg bg-brand-accent/10 border border-brand-accent/20 text-brand-accent">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-brand-muted font-bold uppercase tracking-wider block">Location</span>
                <span className="text-brand-text font-semibold text-sm sm:text-base">Kochi, Kerala, India</span>
              </div>
            </div>
          </div>

          {/* Social Links Row */}
          <div className="flex items-center space-x-4 pt-4">
            {profileData.socials
              .filter((social) => social.platform !== 'phone')
              .map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-brand-surface border border-brand-border text-brand-text hover:text-brand-primary hover:border-brand-primary/50 transition-colors shadow-sm cursor-pointer"
                  aria-label={social.platform}
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 md:p-8 rounded-brand bg-brand-surface border border-brand-border shadow-brand">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-brand-text/90">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-brand-bg border rounded-xl px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all ${
                      errors.name ? 'border-red-500/80 focus:border-red-500 focus:ring-red-500/20' : 'border-brand-border/80'
                    }`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <span className="text-red-500 text-xs flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-brand-text/90">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-brand-bg border rounded-xl px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all ${
                      errors.email ? 'border-red-500/80 focus:border-red-500 focus:ring-red-500/20' : 'border-brand-border/80'
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <span className="text-red-500 text-xs flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-brand-text/90">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full bg-brand-bg border rounded-xl px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all ${
                    errors.subject ? 'border-red-500/80 focus:border-red-500 focus:ring-red-500/20' : 'border-brand-border/80'
                  }`}
                  placeholder="Collaborating on a project"
                />
                {errors.subject && (
                  <span className="text-red-500 text-xs flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-brand-text/90">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full bg-brand-bg border rounded-xl px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all resize-none ${
                    errors.message ? 'border-red-500/80 focus:border-red-500 focus:ring-red-500/20' : 'border-brand-border/80'
                  }`}
                  placeholder="Write your message here..."
                />
                {errors.message && (
                  <span className="text-red-500 text-xs flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-brand-primary text-white font-semibold shadow-lg hover:shadow-brand-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Contact
