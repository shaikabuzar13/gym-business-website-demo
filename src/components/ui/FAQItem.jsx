import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <motion.div
      className="border-b border-border"
      initial={false}
      animate={{
        borderBottomColor: isOpen ? '#ef4444' : 'inherit'
      }}
      transition={{ duration: 0.3 }}
    >
      <button
        className="w-full py-6 px-0 flex items-center justify-between cursor-pointer group"
        onClick={onClick}
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          padding: '24px 0'
        }}
      >
        <h3 
          className="text-heading font-heading font-semibold text-white"
          style={{ fontSize: '17px' }}
        >
          {question}
        </h3>
        <motion.div
          className="w-7 h-7 flex items-center justify-center border border-border rounded transition-all duration-300"
          style={{ 
            width: '28px', 
            height: '28px',
            borderColor: isOpen ? '#ef4444' : 'inherit',
            color: isOpen ? '#ef4444' : 'inherit'
          }}
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ 
            type: 'spring',
            stiffness: 300,
            damping: 30
          }}
        >
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 4v16m8-8H4" 
            />
          </svg>
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: 'auto', 
              opacity: 1,
              transition: {
                height: {
                  type: 'spring',
                  stiffness: 300,
                  damping: 30
                },
                opacity: {
                  duration: 0.1,
                  delay: 0.1
                }
              }
            }}
            exit={{ height: 0, opacity: 0 }}
            layout
          >
            <div 
              className="text-muted"
              style={{ 
                fontSize: '14px', 
                lineHeight: '1.9', 
                fontWeight: 300,
                padding: '0 0 24px'
              }}
            >
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export { FAQItem }