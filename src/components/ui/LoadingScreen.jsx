import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

/**
 * LoadingScreen.jsx - Premium cinematic loading screen for IRONPEAK
 * 
 * Sequence:
 * 1. Full black screen appears instantly
 * 2. After 200ms: IRONPEAK logo slices in — left half and right half slide together from outside
 * 3. Logo color: white text, "PEAK" in red with subtle red glow
 * 4. After logo settles (600ms): thin red progress line grows left-to-right across bottom of screen
 * 5. Progress line fills over 1.8 seconds with easing: cubic-bezier(0.7, 0, 0.3, 1)
 * 6. Simultaneously: percentage counter increments (0% → 100%) in top right, font-display, small
 * 7. At 100%: entire screen splits horizontally — top half slides UP, bottom half slides DOWN
 * 8. Site content is revealed beneath
 * 9. After exit: component unmounts from DOM
 */
const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [logoAnimationComplete, setLogoAnimationComplete] = useState(false)
  const progressRef = useRef(null)
  const counterRef = useRef(null)
  const timelineRef = useRef(null)

  useEffect(() => {
    // Guard: ensure DOM elements exist before creating timeline
    if (!progressRef.current || !counterRef.current) return

    const ctx = gsap.context(() => {
      // Initialize GSAP timeline for synchronized animations
      timelineRef.current = gsap.timeline({
        onComplete: () => {
          setTimeout(() => {
            setIsLoading(false)
            if (onComplete) {
              onComplete()
            }
          }, 200) // 200ms buffer before unmounting
        }
      })

      // Logo animation sequence
      timelineRef.current.to({}, { duration: 0.2 }) // Initial black screen

      // Logo slice animation - left and right halves
      timelineRef.current.to('.logo-left', { 
        x: 0, 
        duration: 0.6, 
        ease: 'power2.out' 
      }, 'logo+=0')
      
      timelineRef.current.to('.logo-right', { 
        x: 0, 
        duration: 0.6, 
        ease: 'power2.out' 
      }, 'logo+=0.3')

      // Mark logo animation complete
      timelineRef.current.add(() => {
        setLogoAnimationComplete(true)
      }, 'logo+=0.9')

      // Progress bar and counter animation
      timelineRef.current.to({}, { duration: 0.3 }) // Brief pause after logo

      timelineRef.current.to(progressRef.current, {
        width: '100%',
        duration: 1.8,
        ease: 'cubic-bezier(0.7, 0, 0.3, 1)',
        onUpdate: function() {
          const progress = Math.round(this.progress() * 100)
          setProgress(progress)
        }
      }, 'progress')

      timelineRef.current.to(counterRef.current, {
        innerText: '100%',
        duration: 1.8,
        ease: 'cubic-bezier(0.7, 0, 0.3, 1)',
        snap: { innerText: 1 }
      }, 'progress')

      // Screen split animation
      timelineRef.current.to('.screen-top', {
        y: '-100vh',
        duration: 0.8,
        ease: 'power2.inOut'
      }, 'split')

      timelineRef.current.to('.screen-bottom', {
        y: '100vh',
        duration: 0.8,
        ease: 'power2.inOut'
      }, 'split+=0.2')
    }, progressRef.current?.parentElement)

    return () => {
      ctx.revert()
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading-screen"
          className="fixed inset-0 z-50"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.3 }
          }}
        >
          {/* Split screen containers */}
          <div className="screen-top absolute inset-0 bg-black" />
          <div className="screen-bottom absolute inset-0 bg-black" />
          
          {/* Main loading content */}
          <div className="relative inset-0 flex flex-col items-center justify-center">
            {/* IRONPEAK Logo with slice animation */}
            <div className="relative w-64 h-20 mb-16">
              {/* Left half */}
              <motion.div
                className="logo-left absolute left-0 top-0 w-1/2 h-full overflow-hidden"
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                transition={{ duration: 0.6, ease: 'power2.out' }}
              >
                <span className="absolute inset-0 flex items-center justify-end pr-2">
                  <span className="text-6xl font-bold text-white">IRON</span>
                </span>
              </motion.div>
              
              {/* Right half */}
              <motion.div
                className="logo-right absolute right-0 top-0 w-1/2 h-full overflow-hidden"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                transition={{ duration: 0.6, ease: 'power2.out', delay: 0.3 }}
              >
                <span className="absolute inset-0 flex items-center justify-start pl-2">
                  <span className="text-6xl font-bold text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">PEAK</span>
                </span>
              </motion.div>
            </div>

            {/* Progress bar */}
            {logoAnimationComplete && (
              <motion.div
                className="w-80 h-1 bg-gray-900 rounded-full overflow-hidden mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <motion.div
                  ref={progressRef}
                  className="h-full bg-red-500 rounded-full"
                  initial={{ width: '0%' }}
                />
              </motion.div>
            )}

            {/* Percentage counter */}
            {logoAnimationComplete && (
              <motion.div
                ref={counterRef}
                className="absolute top-8 right-8 text-sm font-display font-semibold text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                0%
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export { LoadingScreen }