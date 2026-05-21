import React, { useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { staggerContainer } from '../../utils/animations'

/**
 * AnimatedText.jsx - Text reveal animation component with multiple modes
 * 
 * Props:
 * - children: ReactNode - Text content to animate
 * - mode: 'fadeUp' | 'slideLeft' | 'reveal' | 'char' | 'word' - Animation mode
 * - delay: number - Animation delay in seconds
 * - className: string - Additional CSS classes
 */
const AnimatedText = ({ 
  children, 
  mode = 'fadeUp', 
  delay = 0, 
  className = '' 
}) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    once: true, 
    amount: 0.2,
    margin: '-50px'
  })

  const getAnimationVariants = () => {
    const baseVariants = {
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    }

    switch (mode) {
      case 'fadeUp':
        return {
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: 'easeOut' }
        }
      
      case 'slideLeft':
        return {
          hidden: { opacity: 0, x: -60 },
          visible: { opacity: 1, x: 0 },
          transition: { duration: 0.8, delay, ease: 'easeOut' }
        }
      
      case 'reveal':
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
          transition: { duration: 1.2, delay }
        }
      
      case 'char':
        return {
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.05,
              delayChildren: delay
            }
          }
        }
      
      case 'word':
        return {
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
              delayChildren: delay
            }
          }
        }
      
      default:
        return baseVariants
    }
  }

  const renderContent = () => {
    if (!isInView) return null

    switch (mode) {
      case 'char':
        return children.split('').map((char, index) => (
          <motion.span
            key={index}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: index * 0.05 + delay }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))

      case 'word':
        return children.split(' ').map((word, index) => (
          <motion.span
            key={index}
            className="inline-block overflow-hidden"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: index * 0.1 + delay }}
          >
            <span className="inline-block">{word}</span>
          </motion.span>
        ))

      case 'reveal':
        return (
          <div className="relative inline-block">
            <motion.span
              className="relative z-10"
              variants={getAnimationVariants()}
              initial="hidden"
              animate="visible"
            >
              {children}
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-red origin-left"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 1.2, delay, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
            />
          </div>
        )

      default:
        return (
          <motion.span
            variants={getAnimationVariants()}
            initial="hidden"
            animate="visible"
          >
            {children}
          </motion.span>
        )
    }
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={mode === 'char' || mode === 'word' ? staggerContainer : undefined}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {renderContent()}
    </motion.div>
  )
}

export { AnimatedText }