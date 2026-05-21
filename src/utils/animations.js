import { motion } from 'framer-motion'

// Framer Motion Variants
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.8, ease: 'easeOut' }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export const textReveal = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
}

export const letterReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
}

// Stagger animations for lists
export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
}

// Hover animations
export const hoverScale = {
  whileHover: { scale: 1.05 },
  transition: { duration: 0.3, ease: 'easeOut' }
}

export const hoverLift = {
  whileHover: { y: -10 },
  transition: { duration: 0.3, ease: 'easeOut' }
}

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 0 30px rgba(201, 168, 76, 0.5)',
    transition: { duration: 0.3, ease: 'easeOut' }
  }
}

// Button animations
export const buttonTap = {
  whileTap: { scale: 0.95 },
  transition: { duration: 0.1, ease: 'easeOut' }
}

// Parallax animations
export const parallax = {
  initial: { y: 0 },
  animate: (y) => ({
    y: y,
    transition: {
      duration: 1,
      ease: 'easeOut'
    }
  })
}

// Scroll reveal animations
export const scrollReveal = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' }
}

// Loading animations
export const loadingPulse = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [1, 0.7, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// Page transition
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: 'easeOut' }
}

// Combined animations for complex elements
export const heroTextAnimation = {
  initial: { opacity: 0, y: 50 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: 'easeOut'
    }
  }
}

export const heroButtonAnimation = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.3,
      ease: 'easeOut'
    }
  }
}

export const cardHover = {
  whileHover: {
    y: -10,
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
    transition: { duration: 0.3, ease: 'easeOut' }
  }
}

export const magneticEffect = {
  whileHover: {
    scale: 1.05,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
  whileTap: {
    scale: 0.95,
    transition: { duration: 0.1, ease: 'easeOut' }
  }
}