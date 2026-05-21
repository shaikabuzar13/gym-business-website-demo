import React from 'react'
import { motion } from 'framer-motion'

/**
 * ProgramCard.jsx - Premium fitness program card component
 * 
 * Props:
 * - number: number - Program number (1-8)
 * - icon: string - Icon name or character
 * - name: string - Program name
 * - description: string - Program description
 * - tag: string - Program tag (STRENGTH, BURN, ENDURANCE, etc.)
 * - color: string - Accent color override (optional)
 */

const ProgramCard = ({ number, icon, name, description, tag, color = 'red' }) => {
  const colorClasses = {
    red: {
      border: 'border-red',
      bg: 'bg-red',
      text: 'text-red',
      hoverBg: 'bg-red',
      hoverText: 'text-white'
    },
    blue: {
      border: 'border-blue',
      bg: 'bg-blue',
      text: 'text-blue',
      hoverBg: 'bg-blue',
      hoverText: 'text-white'
    },
    green: {
      border: 'border-green',
      bg: 'bg-green',
      text: 'text-green',
      hoverBg: 'bg-green',
      hoverText: 'text-white'
    },
    yellow: {
      border: 'border-yellow',
      bg: 'bg-yellow',
      text: 'text-yellow',
      hoverBg: 'bg-yellow',
      hoverText: 'text-black'
    },
    orange: {
      border: 'border-orange',
      bg: 'bg-orange',
      text: 'text-orange',
      hoverBg: 'bg-orange',
      hoverText: 'text-white'
    }
  }

  const currentColor = colorClasses[color] || colorClasses.red

  return (
    <motion.div
      className="relative min-h-[280px] bg-card flex flex-col justify-end p-[36px_28px] group"
      whileHover={{
        y: -6,
        transition: { duration: 0.3 }
      }}
    >
      {/* Red gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-red/0 to-red/0 group-hover:from-red/8 group-hover:to-red/8 transition-all duration-300 pointer-events-none" />
      
      {/* Left border animation */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-0 bg-red group-hover:w-[2px] transition-all duration-300"
        initial={{ scaleY: 0 }}
        whileHover={{ scaleY: 1 }}
      />

      {/* Number (top-left absolute) */}
      <div className="absolute top-6 left-6 font-display text-[80px] leading-none text-border group-hover:text-red/12 transition-colors duration-300">
        {number}
      </div>

      {/* Icon (top-right absolute) */}
      <motion.div 
        className="absolute top-6 right-6 text-[40px] opacity-12 text-red font-display group-hover:opacity-25 group-hover:scale-110 transition-all duration-300"
      >
        {icon}
      </motion.div>

      {/* Content (bottom) */}
      <div className="relative z-10">
        <h3 className="font-display text-[26px] text-white leading-[1.1] mb-2">
          {name}
        </h3>
        <p className="text-[13px] text-muted leading-[1.6] mt-2">
          {description}
        </p>
        <div className={`inline-block mt-3 px-[12px] py-[4px] ${currentColor.bg}/12 ${currentColor.text} font-heading text-[10px] letter-spacing-[2px] uppercase transition-all duration-300 group-hover:${currentColor.hoverBg} group-hover:${currentColor.hoverText}`}>
          {tag}
        </div>
      </div>

      {/* Arrow (bottom-right) */}
      <motion.div 
        className="absolute bottom-6 right-6 w-[32px] h-[32px] border border-border flex items-center justify-center text-muted group-hover:border-red group-hover:text-red transition-all duration-300"
        whileHover={{ rotate: 45 }}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.div>
    </motion.div>
  )
}

export { ProgramCard }