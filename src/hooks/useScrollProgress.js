import { useEffect, useState } from 'react'

export const useScrollProgress = (setProgress) => {
  const [scrollY, setScrollY] = useState(0)
  const [documentHeight, setDocumentHeight] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      const progress = (scrollY / (documentHeight - viewportHeight)) * 100
      setProgress(Math.min(progress, 100))
    }

    const updateHeights = () => {
      setDocumentHeight(document.documentElement.scrollHeight)
      setViewportHeight(window.innerHeight)
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', updateHeights)
    updateHeights()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateHeights)
    }
  }, [scrollY, documentHeight, viewportHeight, setProgress])
}