import React from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'

const ResultCards = () => {
  const results = [
    { number: 18, unit: 'kg', label: 'Fat Lost', color: 'text-red-500' },
    { number: 12, unit: 'kg', label: 'Muscle', color: 'text-yellow-500' },
    { number: 90, unit: 'Days', color: 'text-white' }
  ]

  return (
    <div className="flex justify-center space-x-6 mt-8">
      {results.map((result, index) => (
        <motion.div
          key={index}
          className="bg-card border border-border rounded-lg px-6 py-4 text-center min-w-[120px]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          whileHover={{ 
            scale: 1.05,
            borderColor: 'rgba(239, 68, 68, 0.3)'
          }}
        >
          <motion.div
            className={`font-display font-bold text-3xl ${result.color}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: index * 0.1 + 0.3,
              type: "spring",
              stiffness: 200,
              damping: 15
            }}
          >
            <CountUp
              end={result.number}
              duration={2}
              delay={index * 0.2}
            />
            {result.unit && <span className="text-lg font-normal ml-1">{result.unit}</span>}
          </motion.div>
          <div className="font-heading text-xs uppercase tracking-wider text-gray-400 mt-2">
            {result.label}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export { ResultCards }