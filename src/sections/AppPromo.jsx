import React from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { MagneticButton } from '../components/ui/MagneticButton'
import { SectionTag } from '../components/ui/SectionTag'
import { APP_PROMO } from '../utils/constants'

const AppPromo = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-red-900/20 to-black" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-500 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <ScrollReveal>
              <SectionTag text="Mobile App" />
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="text-title font-heading font-bold text-white">
                Get the IRONPEAK App
              </h2>
            </ScrollReveal>

            <ScrollReveal>
              <p className="text-xl text-gray-300 mb-8">
                {APP_PROMO.description}
              </p>
            </ScrollReveal>

            {/* Features */}
            <ScrollReveal>
              <div className="space-y-4">
                {APP_PROMO.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
                  >
                    <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>

            {/* Download Buttons */}
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row gap-4">
                <MagneticButton className="bg-black border-2 border-yellow-500 text-yellow-500 px-6 py-3 flex items-center justify-center space-x-2">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                  <span>Download on App Store</span>
                </MagneticButton>
                
                <MagneticButton className="bg-black border-2 border-yellow-500 text-yellow-500 px-6 py-3 flex items-center justify-center space-x-2">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5h15c.83 0 1.5.67 1.5 1.5v17c0 .83-.67 1.5-1.5 1.5h-15c-.83 0-1.5-.67-1.5-1.5zM9 8h2v2H9V8zm0 3h2v2H9v-2zm3-3h2v2h-2V8zm0 3h2v2h-2v-2zm3-3h2v2h-2V8zm0 3h2v2h-2v-2zM5 8h2v2H5V8zm0 3h2v2H5v-2zm13 7H6v-1.5c0-.83.67-1.5 1.5-1.5h9c.83 0 1.5.67 1.5 1.5V18z"/>
                  </svg>
                  <span>Get it on Google Play</span>
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Content - Phone Mockup */}
          <ScrollReveal>
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="w-80 h-96 mx-auto bg-gradient-to-br from-yellow-500/20 to-red-500/20 rounded-3xl p-4 shadow-2xl">
                <div className="w-full h-full bg-black rounded-2xl overflow-hidden relative">
                  {/* Phone Screen */}
                  <div className="absolute inset-4 bg-gray-900 rounded-xl overflow-hidden">
                    <div className="h-full bg-gradient-to-br from-yellow-500/10 to-red-500/10 flex flex-col">
                      {/* Status Bar */}
                      <div className="h-6 bg-black/50 flex items-center justify-between px-4 text-xs text-gray-400">
                        <span>9:41</span>
                        <div className="flex space-x-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                          </svg>
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1v0a1 1 0 110 2v0a1 1 0 01-1-1z" clipRule="evenodd"/>
                          </svg>
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z"/>
                            <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z"/>
                          </svg>
                        </div>
                      </div>
                      
                      {/* App Content */}
                      <div className="flex-1 flex flex-col items-center justify-center space-y-4 p-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-red-500 rounded-full flex items-center justify-center">
                          <span className="text-2xl font-bold text-black">IP</span>
                        </div>
                        <h3 className="text-xl font-bold text-white">IRONPEAK</h3>
                        <p className="text-sm text-gray-400 text-center">Your fitness companion</p>
                        
                        {/* App Features */}
                        <div className="w-full space-y-2 mt-8">
                          <div className="h-8 bg-gray-800 rounded animate-pulse" />
                          <div className="h-8 bg-gray-800 rounded animate-pulse" style={{ animationDelay: '0.2s' }} />
                          <div className="h-8 bg-gray-800 rounded animate-pulse" style={{ animationDelay: '0.4s' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-500/20 rounded-lg"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-red-500/20 rounded-lg"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, -5, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export { AppPromo }