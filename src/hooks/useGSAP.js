import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

export const useGSAP = () => {
  useEffect(() => {
    try {
      gsap.registerPlugin(ScrollTrigger)

      // Global GSAP setup
      gsap.config({
        nullTargetWarn: false,
      })
    } catch (err) {
      console.warn('GSAP initialization failed:', err)
    }

    // Cleanup
    return () => {
      try {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill())
        gsap.killTweensOf('*')
      } catch (err) {
        console.warn('GSAP cleanup failed:', err)
      }
    }
  }, [])
}