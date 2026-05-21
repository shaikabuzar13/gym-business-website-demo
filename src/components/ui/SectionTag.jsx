import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * SectionTag.jsx - Branded section label shown above every section title
 * 
 * Props:
 * - children: ReactNode - Text content for the section tag
 * - align: 'left' | 'center' - Text alignment
 */
const SectionTag = ({ children, align = 'left' }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
    rootMargin: '50px'
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const lineVariants = {
    hidden: { width: 0 },
    visible: { width: 30 }
  }

  const textVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }

  const getAlignmentClasses = () => {
    switch (align) {
      case 'center':
        return 'justify-center'
      case 'left':
      default:
        return 'items-center gap-3'
    }
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-flex ${getAlignmentClasses()}`}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {align === 'left' && (
        <motion.div
          className="h-px bg-red"
          variants={lineVariants}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
      
      <motion.span
        className="text-red text-sm font-heading font-bold uppercase tracking-widest"
        variants={textVariants}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        {children}
      </motion.span>
      
      {align === 'center' && (
        <motion.div
          className="h-px bg-red"
          variants={lineVariants}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        />
      )}
    </motion.div>
  )
}

export { SectionTag }