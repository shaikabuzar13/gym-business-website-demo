import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionTag } from '../components/ui/SectionTag'
import { GALLERY_ZONES } from '../utils/constants'

const Gallery = () => {
  const [selectedZone, setSelectedZone] = useState(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleKeyDown = (e) => {
    if (!selectedZone) return
    
    if (e.key === 'Escape') {
      setSelectedZone(null)
    } else if (e.key === 'ArrowLeft') {
      const currentIndex = GALLERY_ZONES.findIndex(zone => zone.id === selectedZone.id)
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : GALLERY_ZONES.length - 1
      setSelectedZone(GALLERY_ZONES[prevIndex])
    } else if (e.key === 'ArrowRight') {
      const currentIndex = GALLERY_ZONES.findIndex(zone => zone.id === selectedZone.id)
      const nextIndex = currentIndex < GALLERY_ZONES.length - 1 ? currentIndex + 1 : 0
      setSelectedZone(GALLERY_ZONES[nextIndex])
    }
  }

  useEffect(() => {
    if (selectedZone) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [selectedZone])

  const GalleryCell = ({ zone }) => (
    <motion.div
      className="relative overflow-hidden group cursor-crosshair"
      style={{
        gridColumn: `span ${zone.colSpan}`,
        gridRow: `span ${zone.rowSpan}`,
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={() => setSelectedZone(zone)}
    >
      {/* Gradient Background */}
      <div 
        className="absolute inset-0"
        style={{ background: zone.gradient }}
      />
      
      {/* Hover Overlay */}
      <motion.div 
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ background: 'rgba(232, 0, 61, 0.15)' }}
      />
      
      {/* Inner Content for Zoom Effect */}
      <motion.div 
        className="absolute inset-0 flex flex-col justify-end p-6"
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 0.3 }}
        style={{ transformOrigin: 'center' }}
      >
        {/* Label */}
        <motion.div
          className="font-display text-xs uppercase tracking-[3px] text-white/60"
          initial={{ opacity: 0.6, y: 0 }}
          whileHover={{ opacity: 1, y: -4 }}
          transition={{ duration: 0.3 }}
        >
          {zone.name}
        </motion.div>
        
        {/* Description on hover */}
        <motion.div
          className="text-white/80 text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          {zone.description}
        </motion.div>
      </motion.div>
    </motion.div>
  )

  return (
    <section id="gallery" className="py-20 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Section Intro */}
        <div className="mb-16">
          <ScrollReveal>
            <SectionTag text="THE SPACE" />
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <motion.div
              className="flex items-center gap-8 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.h2 
                className="text-5xl font-heading font-bold text-white flex-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                PREMIUM FACILITY
              </motion.h2>
              
              <motion.div 
                className="flex-1 text-right"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <p className="text-gray-400 max-w-md">
                  Experience architectural excellence in fitness design. Every space crafted for optimal performance and luxury.
                </p>
              </motion.div>
            </motion.div>
          </ScrollReveal>
          
          {/* Decorative Line */}
          <ScrollReveal delay={0.2}>
            <motion.div 
              className="h-px bg-red w-30 ml-0 mt-8"
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </ScrollReveal>
        </div>

        {/* Desktop Grid */}
        {!isMobile && (
          <ScrollReveal>
            <motion.div 
              className="grid grid-cols-12 gap-1 mb-12"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {GALLERY_ZONES.map((zone, index) => (
                <GalleryCell key={zone.id} zone={zone} />
              ))}
            </motion.div>
          </ScrollReveal>
        )}

        {/* Mobile Grid */}
        {isMobile && (
          <ScrollReveal>
            <div className="space-y-4 mb-12">
              {GALLERY_ZONES.map((zone) => (
                <motion.div
                  key={zone.id}
                  className="relative h-60 overflow-hidden rounded-lg cursor-crosshair"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedZone(zone)}
                >
                  {/* Gradient Background */}
                  <div 
                    className="absolute inset-0"
                    style={{ background: zone.gradient }}
                  />
                  
                  {/* Hover Overlay */}
                  <motion.div 
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ background: 'rgba(232, 0, 61, 0.15)' }}
                  />
                  
                  {/* Content */}
                  <motion.div 
                    className="absolute inset-0 flex flex-col justify-end p-4"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.3 }}
                    style={{ transformOrigin: 'center' }}
                  >
                    <motion.div
                      className="font-display text-xs uppercase tracking-[3px] text-white/60"
                      initial={{ opacity: 0.6, y: 0 }}
                      whileHover={{ opacity: 1, y: -4 }}
                      transition={{ duration: 0.3 }}
                    >
                      {zone.name}
                    </motion.div>
                    
                    <motion.div
                      className="text-white/80 text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {zone.description}
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedZone && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedZone(null)}
            >
              <motion.div
                className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Gradient Background */}
                <div 
                  className="w-full h-96 rounded-lg mb-6"
                  style={{ background: selectedZone.gradient }}
                />
                
                {/* Content */}
                <div className="text-center">
                  <motion.h3 
                    className="text-3xl font-heading font-bold text-white mb-2"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    {selectedZone.name}
                  </motion.h3>
                  
                  <motion.p 
                    className="text-gray-400 max-w-md mx-auto"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    {selectedZone.description}
                  </motion.p>
                </div>
                
                {/* Navigation */}
                <div className="flex items-center gap-4 mt-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      const currentIndex = GALLERY_ZONES.findIndex(zone => zone.id === selectedZone.id)
                      const prevIndex = currentIndex > 0 ? currentIndex - 1 : GALLERY_ZONES.length - 1
                      setSelectedZone(GALLERY_ZONES[prevIndex])
                    }}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      const currentIndex = GALLERY_ZONES.findIndex(zone => zone.id === selectedZone.id)
                      const nextIndex = currentIndex < GALLERY_ZONES.length - 1 ? currentIndex + 1 : 0
                      setSelectedZone(GALLERY_ZONES[nextIndex])
                    }}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedZone(null)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                {/* Instructions */}
                <motion.div 
                  className="absolute bottom-4 left-4 text-gray-400 text-sm"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  Use arrow keys to navigate • ESC to close
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export { Gallery }