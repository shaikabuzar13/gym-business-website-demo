import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { GlowCard } from '../components/ui/GlowCard'
import { MagneticButton } from '../components/ui/MagneticButton'
import { SectionTag } from '../components/ui/SectionTag'
import { CONTACT_INFO, ELITE_PROGRAMS } from '../utils/constants'
import { toast } from 'react-hot-toast'

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '+91',
    email: '',
    program: '',
    message: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }
    
    if (!formData.phone || formData.phone.length < 10) {
      newErrors.phone = 'Valid phone number is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.program) {
      newErrors.program = 'Please select a program'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      
      // Show success toast
      toast.success(
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Message Sent! We'll call you within 2 hours.
        </div>,
        {
          duration: 4000,
          position: 'top-center',
          style: {
            background: 'rgba(17, 17, 17, 0.95)',
            color: 'white',
            border: '1px solid rgba(232, 0, 61, 0.3)',
            borderRadius: '0'
          }
        }
      )
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          phone: '+91',
          email: '',
          program: '',
          message: ''
        })
        setIsSubmitted(false)
      }, 2000)
    }, 1500)
  }

  const contactItems = [
    {
      icon: '📍',
      label: 'Location',
      value: CONTACT_INFO.address,
      link: null
    },
    {
      icon: '📞',
      label: 'Phone',
      value: CONTACT_INFO.phone,
      link: `tel:${CONTACT_INFO.phone}`
    },
    {
      icon: '✉',
      label: 'Email',
      value: CONTACT_INFO.email,
      link: `mailto:${CONTACT_INFO.email}`
    },
    {
      icon: '⏰',
      label: 'Hours',
      value: 'Mon–Sat: 5AM–11PM | Sunday: 6AM–9PM',
      link: null
    }
  ]

  return (
    <section id="contact" className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionTag text="GET IN TOUCH" />
          </ScrollReveal>
          <ScrollReveal>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-white mt-8">
              START YOUR JOURNEY
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* LEFT COLUMN - Contact Info + Free Trial */}
          <div className="space-y-8">
            {/* Contact Details */}
            <ScrollReveal>
              <div className="space-y-6">
                {contactItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-5"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-11 h-11 bg-red/10 border border-red/30 rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">{item.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-heading text-red uppercase tracking-widest mb-1">
                        {item.label}
                      </div>
                      {item.link ? (
                        <a 
                          href={item.link}
                          className="text-white hover:text-red transition-colors duration-300"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-white">{item.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Free Trial CTA Card */}
            <ScrollReveal>
              <GlowCard glowColor="red" className="p-8 border-l-4 border-red">
                <div className="text-center">
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                    FREE TRIAL DAY
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Come experience IRONPEAK risk-free. One full day, zero cost.
                  </p>
                  <MagneticButton 
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    BOOK YOUR FREE DAY
                  </MagneticButton>
                  <p className="text-xs text-gray-500 mt-4 uppercase tracking-widest">
                    No credit card required
                  </p>
                </div>
              </GlowCard>
            </ScrollReveal>

            {/* Google Map Placeholder */}
            <ScrollReveal>
              <GlowCard className="p-8 bg-black/50">
                <div className="flex flex-col items-center justify-center h-64 bg-black rounded">
                  <div className="text-4xl mb-4">📍</div>
                  <a 
                    href="https://maps.google.com/?q=Kurnool+Main+Road,+Near+Clock+Tower,+Kurnool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red hover:text-red/80 transition-colors duration-300 flex items-center gap-2"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </GlowCard>
            </ScrollReveal>
          </div>

          {/* RIGHT COLUMN - Contact Form */}
          <ScrollReveal>
            <GlowCard className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name | Last Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-heading text-red uppercase tracking-widest mb-2 block">
                      FIRST NAME
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-card border ${errors.firstName ? 'border-red' : 'border-border'} text-white focus:outline-none focus:border-red focus:ring-0 transition-all duration-300`}
                      placeholder="Your first name"
                    />
                    {errors.firstName && (
                      <p className="text-red text-xs font-heading mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-heading text-red uppercase tracking-widest mb-2 block">
                      LAST NAME
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-card border ${errors.lastName ? 'border-red' : 'border-border'} text-white focus:outline-none focus:border-red focus:ring-0 transition-all duration-300`}
                      placeholder="Your last name"
                    />
                    {errors.lastName && (
                      <p className="text-red text-xs font-heading mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="text-xs font-heading text-red uppercase tracking-widest mb-2 block">
                    PHONE
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-card border ${errors.phone ? 'border-red' : 'border-border'} text-white focus:outline-none focus:border-red focus:ring-0 transition-all duration-300`}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && (
                    <p className="text-red text-xs font-heading mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="text-xs font-heading text-red uppercase tracking-widest mb-2 block">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-card border ${errors.email ? 'border-red' : 'border-border'} text-white focus:outline-none focus:border-red focus:ring-0 transition-all duration-300`}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-red text-xs font-heading mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Program Interest */}
                <div>
                  <label className="text-xs font-heading text-red uppercase tracking-widest mb-2 block">
                    PROGRAM INTEREST
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-card border ${errors.program ? 'border-red' : 'border-border'} text-white focus:outline-none focus:border-red focus:ring-0 transition-all duration-300 appearance-none`}
                  >
                    <option value="">Select a program</option>
                    {ELITE_PROGRAMS.map(program => (
                      <option key={program.id} value={program.name}>
                        {program.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {errors.program && (
                    <p className="text-red text-xs font-heading mt-1">{errors.program}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs font-heading text-red uppercase tracking-widest mb-2 block">
                    MESSAGE
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 bg-card border border-border text-white focus:outline-none focus:border-red focus:ring-0 transition-all duration-300 resize-none"
                    placeholder="Tell us about your fitness goals..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <MagneticButton 
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full relative overflow-hidden"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </div>
                  ) : isSubmitted ? (
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Message Sent!
                    </div>
                  ) : (
                    'SEND MESSAGE →'
                  )}
                </MagneticButton>
              </form>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export { Contact }