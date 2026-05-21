import React, { useEffect, useState, lazy, Suspense } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { useLenis } from './hooks/useLenis'
import { useScrollProgress } from './hooks/useScrollProgress'

// Components
import { LoadingScreen } from './components/ui/LoadingScreen'
import { CustomCursor } from './components/ui/CustomCursor'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { WhatsAppButton } from './components/ui/WhatsAppButton'
import { SectionSkeleton } from './components/ui/SectionSkeleton'
import { ErrorBoundary } from './components/ui/ErrorBoundary'

// Sections - Lazy load all except Hero (above fold)
import { Hero } from './sections/Hero'
const MarqueeBar = lazy(() => import('./components/ui/MarqueeBar'))
const Trust = lazy(() => import('./sections/Trust'))
const Programs = lazy(() => import('./sections/Programs'))
const Trainers = lazy(() => import('./sections/Trainers'))
const Transformations = lazy(() => import('./sections/Transformations'))
const Pricing = lazy(() => import('./sections/Pricing'))
const Gallery = lazy(() => import('./sections/Gallery'))
const BMICalculator = lazy(() => import('./sections/BMICalculator'))
const AppPromo = lazy(() => import('./sections/AppPromo'))
const FAQ = lazy(() => import('./sections/FAQ'))
const Contact = lazy(() => import('./sections/Contact'))

// Scroll Progress Bar Component
const ScrollProgressBar = ({ progress }) => {
  return (
    <div 
      className="scroll-progress"
      style={{ transform: `scaleX(${progress})` }}
    />
  )
}

// Page Transition Component
const PageTransition = ({ children }) => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={isVisible}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  
  // Initialize Lenis smooth scroll
  useLenis()
  
  // Initialize scroll progress
  useScrollProgress(setProgress)

  useEffect(() => {
    try {
      // Initialize GSAP plugins
      gsap.registerPlugin(ScrollTrigger)
    } catch (err) {
      console.warn('GSAP plugin registration failed:', err)
    }
  }, [])

  // Handle loading screen completion
  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      <CustomCursor />
      <HelmetProvider>
        <div className="relative">
          {/* Scroll Progress Bar */}
          <ScrollProgressBar progress={progress} />

          {/* Loading Screen */}
          <AnimatePresence>
            {isLoading && (
              <LoadingScreen onComplete={handleLoadingComplete} />
            )}
          </AnimatePresence>

          {/* Main Content */}
          <AnimatePresence mode="wait">
            {!isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Navigation */}
                <Navbar />

                {/* Main Sections */}
                <main>
                  <Hero />
                  <ErrorBoundary>
                    <Suspense fallback={<SectionSkeleton />}>
                      <MarqueeBar />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <Trust />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <Programs />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <Trainers />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <Transformations />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <Pricing />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <Gallery />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <BMICalculator />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <AppPromo />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <FAQ />
                    </Suspense>
                    <Suspense fallback={<SectionSkeleton />}>
                      <Contact />
                    </Suspense>
                  </ErrorBoundary>
                </main>

                {/* Footer */}
                <Footer />
                
                {/* WhatsApp Floating Button */}
                <WhatsAppButton />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </HelmetProvider>
    </>
  )
}

export default App
