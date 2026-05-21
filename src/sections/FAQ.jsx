import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { MagneticButton } from '../components/ui/MagneticButton'
import { FAQ as FAQData } from '../utils/constants'
import { FAQItem } from '../components/ui/FAQItem'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const filteredFAQ = FAQData.filter(item =>
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const leftColumn = filteredFAQ.filter((_, index) => index % 2 === 0)
  const rightColumn = filteredFAQ.filter((_, index) => index % 2 === 1)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="faq" className="py-20 bg-black/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <div className="text-yellow-500 text-sm font-semibold uppercase tracking-wider">
              GOT QUESTIONS
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <h2 className="text-title font-heading font-bold text-white mt-8">
              FREQUENTLY ASKED
            </h2>
          </ScrollReveal>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Search functionality */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="Search FAQs..."
              className="w-full px-4 py-3 bg-card border border-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left column */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {leftColumn.map((item, index) => (
                <motion.div key={`left-${index}`} variants={itemVariants}>
                  <FAQItem
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === FAQData.indexOf(item)}
                    onClick={() => toggleFAQ(FAQData.indexOf(item))}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Right column */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {rightColumn.map((item, index) => (
                <motion.div key={`right-${index}`} variants={itemVariants}>
                  <FAQItem
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === FAQData.indexOf(item)}
                    onClick={() => toggleFAQ(FAQData.indexOf(item))}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bottom CTAs */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-gray-400 mb-8">
              Still have questions? We're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <MagneticButton
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg font-semibold transition-colors"
                onClick={() => window.open('https://wa.me/919876543210', '_blank')}
              >
                Chat on WhatsApp
              </MagneticButton>
              <MagneticButton
                className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg font-semibold transition-all"
                onClick={() => window.location.href = 'tel:+919876543210'}
              >
                Call Us Now
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export { FAQ }