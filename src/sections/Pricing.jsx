import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { PriceCard } from '../components/ui/PriceCard'
import { PRICING_PLANS, COMPARISON_FEATURES } from '../utils/constants'

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false)
  const [showComparison, setShowComparison] = useState(false)

  const currentPlans = isYearly ? PRICING_PLANS.yearly : PRICING_PLANS.monthly

  return (
    <section id="pricing" className="py-20 bg-black/50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="text-red-500 text-sm font-bold uppercase tracking-wider">
                MEMBERSHIP
              </span>
              <h2 className="text-5xl font-heading font-bold text-white">
                CHOOSE YOUR PLAN
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-xl text-gray-400 mt-4 max-w-2xl mx-auto">
              Premium fitness memberships designed to transform your health and lifestyle
            </p>
          </ScrollReveal>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <motion.div
            className="relative bg-card border border-border rounded-full p-1 flex items-center"
            whileHover={{ scale: 1.02 }}
          >
            <motion.button
              className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                !isYearly
                  ? 'text-white bg-red-600 shadow-lg'
                  : 'text-muted'
              }`}
              onClick={() => setIsYearly(false)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Monthly
            </motion.button>
            
            <motion.button
              className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                isYearly
                  ? 'text-white bg-red-600 shadow-lg'
                  : 'text-muted'
              }`}
              onClick={() => setIsYearly(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Yearly
              <AnimatePresence>
                {isYearly && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-3 py-1 text-xs font-bold uppercase rounded shadow-lg"
                  >
                    Save 25%
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            
            <motion.div
              className="absolute top-1 left-1 w-[calc(50%-0.5rem)] h-[calc(100%-0.5rem)] bg-red-600 rounded-full"
              animate={{ x: isYearly ? '100%' : '0%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            />
          </motion.div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-border max-w-6xl mx-auto mb-12">
          {currentPlans.map((plan, index) => (
            <ScrollReveal key={plan.id} delay={index * 0.1}>
              <PriceCard
                plan={plan.title}
                price={plan.price}
                period={plan.period}
                features={plan.features}
                featured={plan.featured}
              />
            </ScrollReveal>
          ))}
        </div>

        {/* Comparison Toggle */}
        <div className="text-center mb-8">
          <motion.button
            onClick={() => setShowComparison(!showComparison)}
            className="text-muted hover:text-white transition-colors text-sm"
            whileHover={{ scale: 1.05 }}
          >
            {showComparison ? 'Hide comparison' : 'Compare all features →'}
          </motion.button>
        </div>

        {/* Comparison Table */}
        <AnimatePresence>
          {showComparison && (
            <motion.div
              initial={{ maxHeight: 0, opacity: 0 }}
              animate={{ maxHeight: 1000, opacity: 1 }}
              exit={{ maxHeight: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="bg-card border border-border rounded-lg overflow-hidden max-w-4xl mx-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 text-muted text-sm uppercase tracking-wider font-medium">
                        Features
                      </th>
                      <th className="text-center p-4 text-muted text-sm uppercase tracking-wider font-medium">
                        Starter
                      </th>
                      <th className="text-center p-4 text-red-500 text-sm uppercase tracking-wider font-medium">
                        Elite
                      </th>
                      <th className="text-center p-4 text-muted text-sm uppercase tracking-wider font-medium">
                        Champion
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_FEATURES.map((category, categoryIndex) => (
                      <React.Fragment key={categoryIndex}>
                        <tr className="border-b border-border bg-card/50">
                          <td colSpan={4} className="p-4 text-muted text-sm font-medium uppercase tracking-wider">
                            {category.category}
                          </td>
                        </tr>
                        {category.features.map((feature, featureIndex) => (
                          <tr
                            key={featureIndex}
                            className={`border-b border-border ${featureIndex % 2 === 0 ? 'bg-card/30' : 'bg-card/50'}`}
                          >
                            <td className="p-4 text-sm text-muted">
                              {feature}
                            </td>
                            <td className="p-4 text-center">
                              {currentPlans[0].features[featureIndex]?.disabled ? (
                                <span className="text-muted">✗</span>
                              ) : (
                                <span className="text-green-500">✓</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              {currentPlans[1].features[featureIndex]?.disabled ? (
                                <span className="text-muted">✗</span>
                              ) : (
                                <span className="text-green-500">✓</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              {currentPlans[2].features[featureIndex]?.disabled ? (
                                <span className="text-muted">✗</span>
                              ) : (
                                <span className="text-green-500">✓</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guarantee Strip */}
        <div className="mt-16 border border-border rounded-lg p-6 text-center">
          <div className="flex items-center justify-center gap-3 text-muted text-sm">
            <span className="text-red-500">🔒</span>
            <span>
              30-Day Money Back Guarantee — If you're not completely satisfied in your first 30 days, we'll refund 100% of your first month. No questions asked.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Pricing }