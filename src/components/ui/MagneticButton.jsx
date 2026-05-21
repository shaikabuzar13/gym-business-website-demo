import React, { useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * MagneticButton.jsx - A button that magnetically follows the cursor on hover
 * 
 * Props:
 * - children: ReactNode - Content to render inside the button
 * - variant: 'primary' | 'outline' | 'ghost' - Button visual style variant
 * - size: 'sm' | 'md' | 'lg' - Button size variant
 * - onClick: Function - Click handler function
 * - className: string - Additional CSS classes
 */
const MagneticButton = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  className = '',
  ...props 
}) => {
  const buttonRef = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springConfig = { stiffness: 150, damping: 15 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  useEffect(() => {
    const button = buttonRef.current
    if (!button) return

    const handleMouseMove = (e) => {
      const { left, top, width, height } = button.getBoundingClientRect()
      const centerX = left + width / 2
      const centerY = top + height / 2
      const deltaX = e.clientX - centerX
      const deltaY = e.clientY - centerY
      
      x.set(deltaX * 0.3)
      y.set(deltaY * 0.3)
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    button.addEventListener('mousemove', handleMouseMove)
    button.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      button.removeEventListener('mousemove', handleMouseMove)
      button.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [x, y])

  const getVariantClasses = () => {
    const baseClasses = 'relative overflow-hidden font-heading font-weight-700 text-transform-uppercase letter-spacing-3px transition-all duration-300 cursor-pointer'
    
    const sizeClasses = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg'
    }

    const variantClasses = {
      primary: 'bg-red clip-path-angled',
      outline: 'border border-border hover:border-red hover:text-red',
      ghost: 'bg-transparent hover:bg-red/10'
    }

    return `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`
  }

  return (
    <motion.button
      ref={buttonRef}
      className={`${getVariantClasses()} ${className}`}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Shimmer sweep animation for primary variant */}
      {variant === 'primary' && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
      
      {/* Hover overlay for outline variant */}
      {variant === 'outline' && (
        <motion.div 
          className="absolute inset-0 bg-red opacity-0"
          whileHover={{ opacity: 0.1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  )
}

export { MagneticButton }