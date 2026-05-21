import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { GlowCard } from '../components/ui/GlowCard'
import { MagneticButton } from '../components/ui/MagneticButton'
import { calculateBMI } from '../utils/bmiUtils'

const BMICalculator = () => {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [age, setAge] = useState('')
  const [heightUnit, setHeightUnit] = useState('cm')
  const [weightUnit, setWeightUnit] = useState('kg')
  const [gender, setGender] = useState(null)
  const [bmiResult, setBmiResult] = useState(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const handleCalculate = () => {
    if (!height || !weight || !age) return
    
    setIsCalculating(true)
    
    setTimeout(() => {
      const heightNum = parseFloat(height)
      const weightNum = parseFloat(weight)
      const ageNum = parseFloat(age)
      
      if (heightNum > 0 && weightNum > 0 && ageNum > 0) {
        const result = calculateBMI(heightNum, weightNum, heightUnit, weightUnit)
        setBmiResult(result)
      }
      setIsCalculating(false)
    }, 800)
  }

  const handleReset = () => {
    setHeight('')
    setWeight('')
    setAge('')
    setHeightUnit('cm')
    setWeightUnit('kg')
    setGender(null)
    setBmiResult(null)
  }

  // Count-up animation for BMI score
  const [displayBmi, setDisplayBmi] = useState(0)
  useEffect(() => {
    if (bmiResult) {
      const duration = 800
      const startTime = Date.now()
      const startValue = 0
      const endValue = bmiResult.bmi
      
      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)
        const currentValue = startValue + (endValue - startValue) * easeOut
        
        setDisplayBmi(parseFloat(currentValue.toFixed(1)))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      animate()
    }
  }, [bmiResult])

  return (
    <section id="bmi" className="py-20 bg-black/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <div className="inline-block px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full">
              <span className="text-[11px] font-heading font-bold text-red-400 tracking-[3px] uppercase">
                HEALTH TOOLS
              </span>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <h2 className="text-title font-heading font-bold text-white mt-8">
              BMI CALCULATOR
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-xl text-gray-400 mt-4 max-w-2xl mx-auto">
              Get your personalised health assessment in seconds.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-80 max-w-7xl mx-auto">
          {/* LEFT - Input Form */}
          <div>
            <ScrollReveal>
              <GlowCard className="p-8">
                <div className="space-y-8">
                  {/* HEIGHT INPUT */}
                  <div>
                    <label className="text-[11px] font-heading font-bold text-gray-400 tracking-[3px] uppercase mb-4 block">
                      HEIGHT
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="w-full bg-transparent border-b border-gray-600 text-white text-[24px] font-heading font-bold focus:border-red-500 focus:shadow-[0_0_20px_rgba(239,68,68,0.3)] outline-none transition-all duration-300"
                        placeholder="0"
                      />
                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => setHeightUnit('cm')}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                            heightUnit === 'cm'
                              ? 'bg-red-500 text-black'
                              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                          }`}
                        >
                          CM
                        </button>
                        <button
                          onClick={() => setHeightUnit('ft')}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                            heightUnit === 'ft'
                              ? 'bg-red-500 text-black'
                              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                          }`}
                        >
                          FT
                        </button>
                      </div>
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        {heightUnit === 'cm' ? 'cm' : 'ft/in'}
                      </span>
                    </div>
                  </div>

                  {/* WEIGHT INPUT */}
                  <div>
                    <label className="text-[11px] font-heading font-bold text-gray-400 tracking-[3px] uppercase mb-4 block">
                      WEIGHT
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full bg-transparent border-b border-gray-600 text-white text-[24px] font-heading font-bold focus:border-red-500 focus:shadow-[0_0_20px_rgba(239,68,68,0.3)] outline-none transition-all duration-300"
                        placeholder="0"
                      />
                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => setWeightUnit('kg')}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                            weightUnit === 'kg'
                              ? 'bg-red-500 text-black'
                              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                          }`}
                        >
                          KG
                        </button>
                        <button
                          onClick={() => setWeightUnit('lbs')}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                            weightUnit === 'lbs'
                              ? 'bg-red-500 text-black'
                              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                          }`}
                        >
                          LBS
                        </button>
                      </div>
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        {weightUnit === 'kg' ? 'kg' : 'lbs'}
                      </span>
                    </div>
                  </div>

                  {/* AGE INPUT */}
                  <div>
                    <label className="text-[11px] font-heading font-bold text-gray-400 tracking-[3px] uppercase mb-4 block">
                      AGE
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full bg-transparent border-b border-gray-600 text-white text-[24px] font-heading font-bold focus:border-red-500 focus:shadow-[0_0_20px_rgba(239,68,68,0.3)] outline-none transition-all duration-300"
                      placeholder="0"
                    />
                  </div>

                  {/* GENDER TOGGLE */}
                  <div>
                    <label className="text-[11px] font-heading font-bold text-gray-400 tracking-[3px] uppercase mb-4 block">
                      GENDER
                    </label>
                    <div className="flex gap-4">
                      <button
                        onClick={() => setGender('male')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                          gender === 'male'
                            ? 'bg-red-500 text-black'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        <span>👨</span>
                        <span className="font-medium">Male</span>
                      </button>
                      <button
                        onClick={() => setGender('female')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                          gender === 'female'
                            ? 'bg-red-500 text-black'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        <span>👩</span>
                        <span className="font-medium">Female</span>
                      </button>
                    </div>
                  </div>

                  {/* CALCULATE BUTTON */}
                  <MagneticButton
                    className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-black font-bold py-4 text-lg"
                    onClick={handleCalculate}
                    disabled={!height || !weight || !age}
                  >
                    {isCalculating ? 'CALCULATING...' : 'CALCULATE BMI →'}
                  </MagneticButton>
                </div>
              </GlowCard>
            </ScrollReveal>
          </div>

          {/* RIGHT - Result Dashboard */}
          <div>
            <ScrollReveal>
              <GlowCard className="p-8 min-h-[600px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {bmiResult ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="text-center space-y-8 w-full"
                    >
                      {/* BMI SCORE */}
                      <div>
                        <div className="text-[11px] font-heading font-bold text-gray-400 tracking-[4px] uppercase mb-4">
                          YOUR BMI SCORE
                        </div>
                        <motion.div
                          className="text-[120px] font-bold mb-4"
                          style={{ color: bmiResult.color }}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 120, damping: 20 }}
                        >
                          {displayBmi}
                        </motion.div>
                        <motion.div
                          className="text-[18px] font-heading font-bold uppercase tracking-[3px]"
                          style={{ color: bmiResult.color }}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.2 }}
                        >
                          {bmiResult.category}
                        </motion.div>
                      </div>

                      {/* BMI SCALE BAR */}
                      <div className="space-y-4">
                        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div className="absolute inset-0 flex">
                            <div className="flex-1 bg-blue-500"></div>
                            <div className="flex-1 bg-green-500"></div>
                            <div className="flex-1 bg-yellow-500"></div>
                            <div className="flex-1 bg-red-500"></div>
                          </div>
                          <motion.div
                            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-red-500 rounded-full"
                            style={{ left: `${bmiResult.barPercent}%`, transform: 'translateX(-50%)' }}
                            initial={{ x: -50 }}
                            animate={{ x: 0 }}
                            transition={{ type: "spring", stiffness: 120, damping: 20 }}
                          />
                        </div>
                        
                        {/* SCALE LABELS */}
                        <div className="flex justify-between text-xs text-gray-400">
                          <div className="flex flex-col items-center">
                            <div className="w-px h-2 bg-gray-600 mb-1"></div>
                            <span>0</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="w-px h-2 bg-gray-600 mb-1"></div>
                            <span>18.5</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="w-px h-2 bg-gray-600 mb-1"></div>
                            <span>25</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="w-px h-2 bg-gray-600 mb-1"></div>
                            <span>30</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="w-px h-2 bg-gray-600 mb-1"></div>
                            <span>40+</span>
                          </div>
                        </div>
                      </div>

                      {/* RECOMMENDATION CARD */}
                      <motion.div
                        className="p-6 rounded-lg border"
                        style={{ 
                          borderColor: bmiResult.color + '40',
                          backgroundColor: bmiResult.color + '10',
                          boxShadow: `0 0 30px ${bmiResult.color}20`
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <p className="text-gray-300 mb-6 leading-relaxed">
                          {bmiResult.recommendation}
                        </p>
                        <button
                          onClick={() => {
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                          }}
                          className="text-red-400 hover:text-red-300 font-medium transition-colors duration-300 inline-flex items-center gap-2"
                        >
                          Book a Free Consultation →
                        </button>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center text-gray-500"
                    >
                      <div className="text-6xl mb-4">📊</div>
                      <p className="text-lg">Enter your details to see results</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlowCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export { BMICalculator }