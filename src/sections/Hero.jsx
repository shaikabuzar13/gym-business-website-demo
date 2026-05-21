import React, { useEffect, useRef, useState } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'
import { HERO_CONFIG } from '../utils/constants'
import { MagneticButton } from '../components/ui/MagneticButton'
import { SectionTag } from '../components/ui/SectionTag'

const wordVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }
  })
}

const Hero = () => {
  const visualRef = useRef(null)
  const scrollIndicatorRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      setIsVisible(true)
    }
  }, [isInView])

  return (
    <section
      id="home"
      ref={ref}
      className="min-h-screen flex flex-col justify-center relative overflow-hidden"
      style={{ background: '#050505', padding: '0 clamp(24px, 6vw, 96px)' }}
    >
      {/* Dark Background */}
      <div className="absolute inset-0 bg-black" style={{ backgroundColor: '#050505' }} />

      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-4" style={{ 
        backgroundImage: `linear-gradient(rgba(232, 0, 61, 0.04) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(232, 0, 61, 0.04) 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }} />

      {/* Radial Gradient Spotlight */}
      <div 
        className="absolute inset-0 opacity-8"
        style={{
          background: 'radial-gradient(circle at 65% 50%, rgba(232, 0, 61, 0.08) 0%, transparent 600px)'
        }}
      />

      {/* Floating Particle System */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          opacity: 0.03,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Content Container */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen">
          {/* LEFT SIDE (full width on mobile) */}
          <div className="w-full flex flex-col justify-center min-h-screen">
            <div className="space-y-8 md:space-y-12">
              {/* Section Tag */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0 }}
                className="hero-tag"
              >
                <SectionTag text={`${HERO_CONFIG.established} — ${HERO_CONFIG.tagline}`} />
              </motion.div>

              {/* Animated Headline */}
              <div className="overflow-hidden">
                <motion.h1
                  className="font-display leading-none"
                  style={{ fontFamily: '"Bebas Neue", sans-serif' }}
                >
                  <motion.span
                    custom={0}
                    variants={wordVariants}
                    initial="hidden"
                    animate="visible"
                    className="block text-white"
                    style={{ fontSize: 'clamp(72px, 12vw, 140px)', lineHeight: 0.9 }}
                  >
                    FORGE
                  </motion.span>
                  <motion.span
                    custom={1}
                    variants={wordVariants}
                    initial="hidden"
                    animate="visible"
                    className="block"
                    style={{ fontSize: 'clamp(72px, 12vw, 140px)', lineHeight: 0.9, color: '#e8003d' }}
                  >
                    YOUR
                  </motion.span>
                  <motion.span
                    custom={2}
                    variants={wordVariants}
                    initial="hidden"
                    animate="visible"
                    className="block text-white"
                    style={{ fontSize: 'clamp(72px, 12vw, 140px)', lineHeight: 0.9 }}
                  >
                    LEGACY
                  </motion.span>
                </motion.h1>
              </div>

              {/* Red Divider Line */}
              <motion.div 
                className="h-0.5 bg-red-500 origin-left"
                style={{ transform: 'scaleX(0)' }}
              />

              {/* Subtitle */}
              <motion.p 
                className="hero-subtitle text-lg md:text-xl text-gray-300 max-w-2xl"
                style={{ lineHeight: 1.6 }}
              >
                {HERO_CONFIG.subtitle}
              </motion.p>

              {/* CTA Buttons */}
              <div className="flex flex-row gap-4 items-center mt-10 flex-wrap">
                <MagneticButton className="hero-cta-primary bg-red-600 text-white px-8 py-4 text-lg font-medium relative overflow-hidden group">
                  <span className="relative z-10">{HERO_CONFIG.primaryCTA}</span>
                  <motion.div 
                    className="absolute inset-0 bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                  <motion.svg 
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 z-10"
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <motion.path 
                      d="M9 5l7 7-7 7" 
                      strokeWidth="2" 
                      initial={{ x: 0 }}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.svg>
                </MagneticButton>

                <MagneticButton className="hero-cta-secondary border-2 border-white/20 text-white px-8 py-4 text-lg font-medium relative overflow-hidden group">
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="w-2 h-2 bg-white rounded-full" />
                    </span>
                    {HERO_CONFIG.secondaryCTA}
                  </span>
                  <motion.div 
                    className="absolute inset-0 border-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileHover={{ scale: 1.1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </MagneticButton>
              </div>

              {/* Animated Stats */}
              <motion.div 
                className="hero-stats"
                style={{ marginTop: '2rem' }}
              >
                <div className="flex flex-row flex-wrap gap-10 md:gap-16 items-end mt-12">
                  {HERO_CONFIG.stats.map((stat, index) => (
                    <React.Fragment key={index}>
                      <div className="flex flex-col items-start">
                        <span style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: '52px', color: 'white', lineHeight: 1 }}>
                          {stat.number}
                        </span>
                        <span style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: '#888', marginTop: '6px' }}>
                          {stat.label}
                        </span>
                      </div>
                      {index < HERO_CONFIG.stats.length - 1 && (
                        <div className="w-px h-10 bg-white/10" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* RIGHT SIDE (40% width, desktop only) */}
          <div className="hidden lg:block w-full lg:w-2/5 relative">
            <div ref={visualRef} className="relative h-full flex items-center justify-center">
              {/* Abstract Athletic Silhouette */}
              <div className="relative w-full h-full">
                {/* Main geometric shape */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Outer glow */}
                    <motion.div 
                      className="absolute inset-0 bg-red-500 rounded-full blur-3xl opacity-20"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.2, 0.3, 0.2],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    />

                    {/* Main geometric composition */}
                    <div className="relative w-80 h-80">
                      {/* Central circle */}
                      <div className="absolute inset-0 border-2 border-red-500 rounded-full opacity-60" />

                      {/* Rotating elements */}
                      <motion.div 
                        className="absolute top-1/2 left-1/2 w-32 h-32 border-2 border-red-500 rounded-full opacity-40"
                        style={{ transform: 'translate(-50%, -50%)' }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      />

                      {/* Floating barbell plates */}
                      <motion.div 
                        className="absolute top-1/4 left-1/4 w-12 h-12 border-2 border-red-500 rounded-full opacity-30"
                        animate={{
                          y: [0, -20, 0],
                          x: [0, 10, 0],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      />

                      <motion.div 
                        className="absolute bottom-1/3 right-1/4 w-8 h-8 border-2 border-red-500 rounded-full opacity-30"
                        animate={{
                          y: [0, 15, 0],
                          x: [0, -8, 0],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 1
                        }}
                      />

                      {/* Supplement bottle */}
                      <motion.div 
                        className="absolute top-1/3 right-1/3 w-6 h-16 border-2 border-red-500 opacity-30"
                        style={{ borderRadius: '2px' }}
                        animate={{
                          rotate: [0, 5, -5, 0],
                          y: [0, -10, 0],
                        }}
                        transition={{
                          duration: 7,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Floating geometric shapes */}
                <motion.div 
                  className="absolute top-10 left-10 w-16 h-16 border border-red-500/30 rounded-lg opacity-20"
                  animate={{
                    rotate: [0, 45, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />

                <motion.div 
                  className="absolute bottom-20 right-10 w-12 h-12 border border-red-500/30 rotate-45 opacity-20"
                  animate={{
                    y: [0, -15, 0],
                    rotate: [45, 60, 45],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2
                  }}
                />

                <motion.div 
                  className="absolute top-1/2 right-20 w-8 h-8 border border-red-500/30 rounded-full opacity-20"
                  animate={{
                    x: [0, 20, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2 opacity-100 hidden md:flex"
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <div className="text-[10px] text-gray-400 uppercase tracking-[4px] transform -rotate-90">
          SCROLL
        </div>
        <div className="w-px h-16 border-r border-gray-600 relative">
          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-red-500 rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}

export { Hero }