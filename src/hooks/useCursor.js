import { useEffect } from 'react'
import { useCursor } from '../context/CursorContext'

export const useCursorHover = () => {
  const { setCursorVariant } = useCursor()

  useEffect(() => {
    const handleMouseEnter = () => {
      setCursorVariant('hover')
    }

    const handleMouseLeave = () => {
      setCursorVariant('default')
    }

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, input, textarea, select, [role="button"]')
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', handleMouseEnter)
      element.addEventListener('mouseleave', handleMouseLeave)
    })

    return () => {
      interactiveElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter)
        element.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [setCursorVariant])
}