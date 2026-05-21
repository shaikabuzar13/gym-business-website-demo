import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)
  const sliderRef = useRef(null)

  const handleMouseDown = (e) => {
    setIsDragging(true)
    updateSliderPosition(e)
  }

  const handleMouseMove = (e) => {
    if (isDragging) {
      updateSliderPosition(e)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = (e) => {
    setIsDragging(true)
    updateSliderPosition(e.touches[0])
  }

  const handleTouchMove = (e) => {
    if (isDragging) {
      e.preventDefault()
      updateSliderPosition(e.touches[0])
    }
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  const updateSliderPosition = (e) => {
    if (!containerRef.current) return
    
    const containerRect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - containerRect.left
    const percentage = Math.max(0, Math.min(100, (x / containerRect.width) * 100))
    
    setSliderPosition(percentage)
  }

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) setIsDragging(false)
    }

    document.addEventListener('mouseup', handleGlobalMouseUp)
    document.addEventListener('touchend', handleGlobalMouseUp)

    return () => {
      document.removeEventListener('mouseup', handleGlobalMouseUp)
      document.removeEventListener('touchend', handleGlobalMouseUp)
    }
  }, [isDragging])

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg bg-gray-900">
      <div 
        ref={containerRef}
        className="relative w-full h-full cursor-col-resize"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* BEFORE Panel */}
        <div 
          className="absolute inset-0 bg-gray-700"
          style={{ 
            clipPath: `inset(0 0 0 ${sliderPosition}%)`,
            filter: 'grayscale(100%)'
          }}
        >
          <div className="absolute top-4 left-4 text-red-500 font-heading font-bold text-sm uppercase tracking-wider">
            DAY 1
          </div>
          
          {/* BEFORE Silhouette */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg 
              className="w-48 h-64 text-gray-500" 
              viewBox="0 0 100 150" 
              fill="currentColor"
            >
              <path d="M50 10 C40 10, 30 20, 30 30 L30 50 C30 55, 25 60, 20 65 L20 80 C20 85, 25 90, 30 90 L40 90 L40 120 C40 125, 45 130, 50 130 C55 130, 60 125, 60 120 L60 90 L70 90 C75 90, 80 85, 80 80 L80 65 C80 60, 75 55, 70 50 L70 30 C70 20, 60 10, 50 10 Z" />
              <circle cx="50" cy="25" r="12" />
            </svg>
          </div>
        </div>

        {/* AFTER Panel */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-red-700/20"
          style={{ 
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            filter: 'sepia(20%) saturate(120%)'
          }}
        >
          <div className="absolute top-4 right-4 text-red-500 font-heading font-bold text-sm uppercase tracking-wider">
            90 DAYS
          </div>
          
          {/* AFTER Silhouette */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg 
              className="w-48 h-64 text-red-400" 
              viewBox="0 0 100 150" 
              fill="currentColor"
            >
              <path d="M50 5 C40 5, 30 15, 30 25 L30 45 C30 50, 25 55, 20 60 L20 75 C20 80, 25 85, 30 85 L40 85 L40 115 C40 120, 45 125, 50 125 C55 125, 60 120, 60 115 L60 85 L70 85 C75 85, 80 80, 80 75 L80 60 C80 55, 75 50, 70 45 L70 25 C70 15, 60 5, 50 5 Z" />
              <circle cx="50" cy="20" r="10" />
              <path d="M35 40 L35 50 M65 40 L65 50 M40 60 L60 60" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Slider Handle */}
        <motion.div
          ref={sliderRef}
          className="absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-red-600 rounded-full cursor-grab active:cursor-grabbing z-10 shadow-lg border-2 border-white"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          animate={{
            scale: isDragging ? 1.1 : 1,
            boxShadow: isDragging ? '0 0 20px rgba(239, 68, 68, 0.5)' : '0 4px 12px rgba(0, 0, 0, 0.3)'
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div className="absolute inset-0 flex items-center justify-center text-white text-xs">
            ◄►
          </div>
        </motion.div>

        {/* Divider Line */}
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-white/50"
          style={{ left: `${sliderPosition}%` }}
        />
      </div>
    </div>
  )
}

export { BeforeAfterSlider }