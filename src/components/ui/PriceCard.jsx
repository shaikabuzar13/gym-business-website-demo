import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PriceCard = ({ plan, price, period, features, featured, accentColor = '#ef4444' }) => {
  return (
    <motion.div
      className={`relative bg-card border border-border rounded-lg overflow-hidden ${
        featured 
          ? 'bg-gradient-to-br from-[#1a0008] to-[#0d0005] border-[rgba(239,68,68,0.3)] shadow-[0_0_80px_rgba(239,68,68,0.12)]' 
          : 'bg-[#111]'
      }`}
      whileHover={featured ? { y: -4 } : { y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={featured ? { transform: 'scale(1.02)' } : {}}
    >
      {/* Featured ribbon */}
      {featured && (
        <div className="absolute top-5 right-[-20px] rotate-45 bg-red-600 text-white px-4 py-1 text-xs font-bold uppercase tracking-wider">
          BEST VALUE
        </div>
      )}

      <div className={`p-11 ${featured ? 'pb-16' : 'pb-11'}`}>
        {/* Plan label */}
        <div className="mb-8">
          <h3 className="text-2xl font-heading font-semibold text-white mb-4 tracking-wider">
            {plan}
          </h3>
          
          {/* Price */}
          <div className="mb-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={price}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ 
                  duration: 0.2, 
                  type: 'spring', 
                  stiffness: 300, 
                  damping: 25 
                }}
                className="flex items-baseline"
              >
                <span className="text-[80px] font-display font-bold text-white leading-none">
                  ₹{price}
                </span>
                <span className="text-[24px] font-display font-bold text-muted ml-1 -mt-6">
                  ₹
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Period text */}
          <p className="text-sm text-muted uppercase tracking-[2px]">
            {period}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Features list */}
        <ul className="space-y-4 mb-8 flex-1">
          {features.map((feature, index) => (
            <motion.li
              key={index}
              className="flex items-start gap-3 text-[14px] text-light font-light"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <span className="text-red-500 font-bold text-[16px] leading-none">—</span>
              <span className={feature.disabled ? 'opacity-30 line-through' : ''}>
                {feature.text}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* CTA Button */}
        <motion.button
          className={`w-full py-4 px-6 rounded-lg font-medium transition-all duration-200 ${
            featured 
              ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl' 
              : 'border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {featured ? 'Get Started' : 'Choose Plan'}
        </motion.button>
      </div>
    </motion.div>
  )
}

export { PriceCard }