import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * ScrollReveal.jsx - Scroll-triggered reveal wrapper component
 * 
 * Props:
 * - children: ReactNode - Content to reveal on scroll
 * - direction: 'up' | 'down' | 'left' | 'right' - Animation direction
 * - delay: number - Animation delay in seconds
 * - duration: number - Animation duration in seconds
 * - threshold: number - Intersection threshold (0-1)
 */
const ScrollReveal = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.8, 
  threshold = 0.2,
  ...props 
}) => {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true,
    rootMargin: '50px'
  })

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: 50, opacity: 0 }
      case 'down':
        return { y: -50, opacity: 0 }
      case 'left':
        return { x: -60, opacity: 0 }
      case 'right':
        return { x: 60, opacity: 0 }
      default:
        return { y: 50, opacity: 0 }
    }
  }

  const getAnimatePosition = () => {
    switch (direction) {
      case 'up':
      case 'down':
        return { y: 0, opacity: 1 }
      case 'left':
      case 'right':
        return { x: 0, opacity: 1 }
      default:
        return { y: 0, opacity: 1 }
    }
  }

  const animationVariants = {
    hidden: getInitialPosition(),
    visible: getAnimatePosition()
  }

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        className={props.className || ''}
        variants={animationVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        transition={{
          duration,
          delay,
          ease: 'easeOut'
        }}
        {...props}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export { ScrollReveal }