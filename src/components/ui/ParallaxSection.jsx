import React, { useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

/**
 * ParallaxSection.jsx - Wraps section content for GSAP-based scroll parallax
 * 
 * Props:
 * - children: ReactNode - Content to wrap with parallax effect
 * - speed: number - Parallax speed (0.3 default)
 * - direction: 'up' | 'down' - Parallax direction
 */
const ParallaxSection = ({ 
  children, 
  speed = 0.3, 
  direction = 'up',
  className = '',
  ...props 
}) => {
  const sectionRef = useRef(null)

  useEffect(() => {
    try {
      gsap.registerPlugin(ScrollTrigger)
    } catch (err) {
      console.warn('ScrollTrigger registration failed:', err)
    }
  }, [])

  useGSAP(() => {
    if (!sectionRef.current) return

    const section = sectionRef.current
    
    try {
      // Create pinned animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      })

      // Calculate movement based on direction and speed
      const movement = direction === 'up' 
        ? `-${speed * 100}%` 
        : `${speed * 100}%`

      // Animate the section content
      tl.to(section, {
        y: movement,
        ease: 'none'
      })
    } catch (err) {
      console.warn('Parallax animation failed:', err)
    }

    // Cleanup function
    return () => {
      try {
        ScrollTrigger.getAll().forEach(trigger => {
          if (trigger.trigger === section) {
            trigger.kill()
          }
        })
      } catch (err) {
        console.warn('Parallax cleanup failed:', err)
      }
    }
  }, [speed, direction])

  return (
    <section
      ref={sectionRef}
      className={`relative ${className}`}
      {...props}
    >
      {children}
    </section>
  )
}

export { ParallaxSection }