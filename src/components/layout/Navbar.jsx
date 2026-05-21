import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCursor } from '../../context/CursorContext'
import { useInView } from 'react-intersection-observer'
import { MagneticButton } from '../ui/MagneticButton'
import { NAVIGATION } from '../../utils/constants'
import { FaPhone, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { setCursorVariant } = useCursor()
  const navRef = useRef(null)

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  // Scroll state detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for active section highlighting
  useEffect(() => {
    const sections = NAVIGATION.map(item => item.href.replace('#', ''))
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id
          setActiveSection(sectionId)
        }
      })
    }, observerOptions)

    sections.forEach(sectionId => {
      const element = document.getElementById(sectionId)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  // Handle mouse events for cursor
  const handleMouseEnter = () => {
    setCursorVariant('hover')
  }

  const handleMouseLeave = () => {
    setCursorVariant('default')
  }

  // Mobile menu handlers
  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMenuOpen(false)
  }

  // Navigation items for desktop
  const navItems = NAVIGATION.map((item, index) => (
    <motion.div
      key={item.name}
      className="relative"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <motion.a
        href={item.href}
        className={`relative text-gray-400 hover:text-white transition-colors duration-300 font-medium text-sm uppercase tracking-wider ${
          activeSection === item.href.replace('#', '') ? 'text-white' : ''
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileHover={{ y: -2 }}
      >
        {item.name}
        <motion.span
          className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-red-500 transform -translate-x-1/2 origin-center"
          whileHover={{ 
            width: '100%',
            transition: { duration: 0.3, ease: 'easeOut' }
          }}
        />
      </motion.a>
    </motion.div>
  ))

  // Mobile menu items with stagger animation
  const mobileNavItems = NAVIGATION.map((item, index) => (
    <motion.div
      key={item.name}
      className="mb-8"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <motion.a
        href={item.href}
        className={`text-white text-3xl font-display font-bold uppercase tracking-wider ${
          activeSection === item.href.replace('#', '') ? 'text-red-500' : 'text-gray-300'
        }`}
        onClick={closeMobileMenu}
        whileHover={{ scale: 1.05 }}
      >
        {item.name}
      </motion.a>
    </motion.div>
  ))

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 w-full h-0.5 z-[100]"
        style={{ background: 'linear-gradient(90deg, #ef4444, #fbbf24, #ef4444)', backgroundSize: '200% 100%' }}
        initial={{ scaleX: 0 }}
        animate={{ 
          scaleX: isScrolled ? 1 : 0,
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
        }}
        transition={{ 
          scaleX: { duration: 0.3, ease: 'easeOut' },
          backgroundPosition: { duration: 2, repeat: Infinity, ease: 'linear' }
        }}
      />

      {/* Main Navigation */}
      <motion.nav
        ref={navRef}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/92 backdrop-blur-xl border-b border-gray-800 py-3' 
            : 'bg-transparent py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        layout
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span
                className="text-xl md:text-3xl font-bold tracking-wider"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  letterSpacing: '3px'
                }}
              >
                <span className="text-white">IRON</span>
                <span className="text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">PEAK</span>
              </motion.span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems}
            </div>

            {/* Right Side - CTA and Phone */}
            <div className="hidden md:flex items-center space-x-6">
              {/* Phone */}
              <motion.a
                href="tel:+1234567890"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm flex items-center space-x-2"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <FaPhone className="text-xs" />
                <span>+1 (234) 567-890</span>
              </motion.a>

             {/* CTA Button */}
             <MagneticButton
               className="bg-red-500 text-black px-6 py-2 font-medium uppercase tracking-wider text-sm hover:shadow-lg transition-all duration-300 clip-path-angled"
               onMouseEnter={handleMouseEnter}
               onMouseLeave={handleMouseLeave}
             >
               FREE TRIAL
             </MagneticButton>
           </div>

           {/* Mobile Menu Button */}
           <motion.button
             className="md:hidden w-11 h-11 flex items-center justify-center text-white z-50"
             onClick={toggleMobileMenu}
             whileHover={{ scale: 1.1 }}
             whileTap={{ scale: 0.9 }}
           >
             <svg
               className="w-6 h-6"
               fill="none"
               viewBox="0 0 24 24"
               stroke="currentColor"
             >
               <motion.path
                 strokeLinecap="round"
                 strokeLinejoin="round"
                 strokeWidth={2}
                 d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                 animate={isMenuOpen ? {
                   rotate: 45,
                   y1: 6,
                   y2: 6
                 } : {}}
                 transition={{ duration: 0.3 }}
               />
             </svg>
           </motion.button>
         </div>
       </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="fixed inset-0 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
             >
              {/* Overlay */}
              <div
                className="absolute inset-0 bg-black/95 backdrop-blur-sm"
                onClick={closeMobileMenu}
              />
              
              {/* Menu Content */}
             <motion.div
               className="absolute right-0 top-0 h-full w-full max-w-sm bg-black/98 backdrop-blur-xl p-8"
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               transition={{ duration: 0.4, ease: 'easeOut' }}
             >
               {/* Close Button */}
               <motion.button
                 className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white"
                 onClick={closeMobileMenu}
                 whileHover={{ scale: 1.1 }}
                 whileTap={{ scale: 0.9 }}
               >
                 <svg
                   className="w-6 h-6"
                   fill="none"
                   viewBox="0 0 24 24"
                   stroke="currentColor"
                 >
                   <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth={2}
                     d="M6 18L18 6M6 6l12 12"
                   />
                 </svg>
               </motion.button>

               {/* Navigation */}
               <div className="mt-16 space-y-6">
                 {mobileNavItems}
               </div>

               {/* Phone */}
               <motion.a
                 href="tel:+1234567890"
                 className="block text-gray-400 hover:text-white transition-colors duration-300 text-lg mb-8 flex items-center space-x-2 py-4"
                 onClick={closeMobileMenu}
                 whileHover={{ x: 10 }}
               >
                 <FaPhone />
                 <span>+1 (234) 567-890</span>
               </motion.a>

               {/* Social Icons */}
               <div className="absolute bottom-8 left-8 right-8">
                 <div className="flex space-x-6 justify-center">
                   {[
                     { icon: FaFacebook, color: 'text-blue-600' },
                     { icon: FaInstagram, color: 'text-pink-600' },
                     { icon: FaTwitter, color: 'text-blue-400' },
                     { icon: FaYoutube, color: 'text-red-600' }
                   ].map((social, index) => (
                     <motion.a
                       key={social.icon.name}
                       href="#"
                       className={`${social.color} text-2xl w-12 h-12 flex items-center justify-center`}
                       whileHover={{ scale: 1.2, rotate: 5 }}
                       whileTap={{ scale: 0.9 }}
                       transition={{ delay: index * 0.1 }}
                     >
                       <social.icon />
                     </motion.a>
                   ))}
                 </div>
               </div>
             </motion.div>
           </motion.div>
         )}
       </AnimatePresence>
      </motion.nav>
    </>
  )
}

export { Navbar }