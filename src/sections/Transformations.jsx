import React from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { MagneticButton } from '../components/ui/MagneticButton'
import { BeforeAfterSlider } from '../components/ui/BeforeAfterSlider'
import { ResultCards } from '../components/ui/ResultCards'
import { TestimonialCard } from '../components/ui/TestimonialCard'
import { VideoTestimonialCards } from '../components/ui/VideoTestimonialCards'

const Transformations = () => {
  const testimonials = [
    {
      id: 1,
      author: 'Vikram Singh',
      text: 'The trainers at IRONPEAK completely transformed my life. I went from 95kg to 75kg in just 6 months. The personalized training and nutrition guidance made all the difference. I feel stronger, more confident, and healthier than ever before.',
      achievement: 'Lost 18kg in 90 days'
    },
    {
      id: 2,
      author: 'Anita Desai',
      text: 'I never thought I could achieve such amazing results. The IRONPEAK community and expert coaching helped me lose 20kg and build lean muscle. This is not just a gym, it\'s a life-changing experience.',
      achievement: 'Transformed in 4 months'
    },
    {
      id: 3,
      author: 'Rahul Mehta',
      text: 'From 110kg to 85kg in 8 months! The structured programs and constant motivation kept me going. The trainers are incredibly knowledgeable and supportive. Best decision I\'ve ever made for my health.',
      achievement: '110kg to 85kg journey'
    }
  ]

  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-full">
                <span className="text-red-500 text-sm font-heading font-bold uppercase tracking-wider">
                  Highest Converting Section
                </span>
              </div>
            </motion.div>
          </ScrollReveal>
          
          <ScrollReveal>
            <motion.h2 
              className="text-title font-heading font-bold text-white mt-8 mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Body Transformation
            </motion.h2>
          </ScrollReveal>
          
          <ScrollReveal>
            <motion.p 
              className="text-xl text-gray-400 mt-4 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Real people, real results. See how our members have transformed their bodies and lives with IRONPEAK's proven programs.
            </motion.p>
          </ScrollReveal>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* LEFT COLUMN - Before/After Visual */}
          <div className="order-2 lg:order-1">
            <ScrollReveal>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <BeforeAfterSlider />
                <ResultCards />
              </motion.div>
            </ScrollReveal>
          </div>

          {/* RIGHT COLUMN - Testimonials */}
          <div className="order-1 lg:order-2">
            <ScrollReveal>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="space-y-6">
                  {testimonials.map((testimonial, index) => (
                    <TestimonialCard 
                      key={testimonial.id} 
                      testimonial={testimonial} 
                      delay={index * 0.12}
                    />
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Banner */}
        <ScrollReveal>
          <motion.div
            className="bg-gray-800 border-l-4 border-red-500 p-6 rounded-r-lg flex items-center justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <div>
              <h3 className="text-white font-heading font-bold text-lg">
                500+ success stories and counting. Yours is next.
              </h3>
            </div>
            <MagneticButton className="bg-red-500 text-black px-6 py-3 font-heading font-bold">
              See All Transformations →
            </MagneticButton>
          </motion.div>
        </ScrollReveal>

        {/* Video Testimonials Section */}
        <div className="mt-20">
          <ScrollReveal>
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-heading font-bold text-white mb-4">
                Watch Real Transformations
              </h3>
              <p className="text-gray-400">
                Hear directly from our members about their journey
              </p>
            </motion.div>
          </ScrollReveal>

          <VideoTestimonialCards />
        </div>
      </div>
    </section>
  )
}

export { Transformations }