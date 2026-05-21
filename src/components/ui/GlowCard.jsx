import React, { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

/**
 * GlowCard.jsx - A premium glassmorphism card with interactive glow on hover
 * 
 * Props:
 * - children: ReactNode - Content to render inside the card
 * - className: string - Additional CSS classes
 * - glowColor: 'red' | 'gold' | 'white' - Glow color variant
 */
const GlowCard = ({ children, className = '', glowColor = 'red', ...props }) => {
  const cardRef = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setMousePosition({ x, y })
    }

    const handleMouseEnter = () => {
      setIsHovered(true)
    }

    const handleMouseLeave = () => {
      setIsHovered(false)
      setMousePosition({ x: 0, y: 0 })
    }

    card.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseenter', handleMouseEnter)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      card.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseenter', handleMouseEnter)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  const getGlowGradient = () => {
    const colors = {
      red: 'rgba(232, 0, 61, 0.12)',
      gold: 'rgba(201, 168, 76, 0.12)',
      white: 'rgba(255, 255, 255, 0.12)'
    }
    
    return `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, ${colors[glowColor]} 0%, transparent 70%)`
  }

  const getBorderGlow = () => {
    const colors = {
      red: 'rgba(232, 0, 61, 0.3)',
      gold: 'rgba(201, 168, 76, 0.3)',
      white: 'rgba(255, 255, 255, 0.3)'
    }
    
    return colors[glowColor]
  }

  return (
    <motion.div
      ref={cardRef}
      className={`relative bg-[rgba(17,17,17,0.8)] backdrop-filter backdrop-blur-[20px] border border-[rgba(255,255,255,0.06)] rounded-none overflow-hidden ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 25 
      }}
      {...props}
    >
      {/* Interactive spotlight that follows cursor */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 opacity-0"
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            background: getGlowGradient()
          }}
        />
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Border glow on hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 border border-[transparent] rounded-none"
          style={{ borderColor: getBorderGlow() }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  )
}

export { GlowCard }