import React from 'react'
import { motion } from 'framer-motion'

const TestimonialCard = ({ testimonial, delay = 0 }) => {
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <motion.div
      className="bg-card border border-gray-700 hover:border-red-500/30 transition-all duration-300 p-8 relative"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ 
        y: -5,
        borderColor: 'rgba(239, 68, 68, 0.3)'
      }}
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 text-6xl font-display text-red-500/10">
        "
      </div>

      {/* Review Text */}
      <blockquote className="text-gray-300 italic text-lg leading-relaxed font-light mb-6 relative z-10">
        "{testimonial.text}"
      </blockquote>

      {/* Divider */}
      <div className="border-t border-gray-700 my-6"></div>

      {/* Author Info */}
      <div className="flex items-center space-x-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-yellow-500 flex items-center justify-center">
          <span className="font-display font-bold text-white text-sm">
            {getInitials(testimonial.author)}
          </span>
        </div>

        {/* Author Details */}
        <div className="flex-1">
          <div className="font-heading font-bold text-white text-sm mb-1">
            {testimonial.author}
          </div>
          <div className="text-red-500 text-xs uppercase tracking-wider font-heading">
            {testimonial.achievement}
          </div>
        </div>

        {/* Stars */}
        <div className="text-yellow-500 text-sm font-heading">
          {'★'.repeat(5)}
        </div>
      </div>
    </motion.div>
  )
}

export { TestimonialCard }