import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { SplitText } from 'gsap/dist/SplitText'
import { CustomEase } from 'gsap/dist/CustomEase'

// Register GSAP plugins
try {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase)
} catch (err) {
  console.warn('GSAP plugin registration failed:', err)
}

// Custom eases
try {
  CustomEase.create('luxury', 'M0,0 C0.25,0.1 0.25,1 1,1') // smooth premium ease
  CustomEase.create('slam', 'M0,0 C0.175,0.885 0.32,1.275 1,1') // elastic overshoot
  CustomEase.create('reveal', 'M0,0 C0.6,0 0.4,1 1,1') // fast start, slow end
} catch (err) {
  console.warn('CustomEase creation failed:', err)
}

// 1. Hero section animation
export const initHeroAnimations = (containerRef) => {
  try {
    const tl = gsap.timeline({ delay: 0.2 })
    tl
      .from('.hero-tag', { opacity: 0, y: 20, duration: 0.6, ease: 'luxury' })
      .from('.hero-word-1', { x: -120, skewX: -8, opacity: 0, duration: 0.7, ease: 'slam' }, '-=0.2')
      .from('.hero-word-2', { y: -80, opacity: 0, duration: 0.6, ease: 'slam' }, '-=0.4')
      .from('.hero-word-3', { scale: 1.4, opacity: 0, duration: 0.7, ease: 'luxury' }, '-=0.3')
      .from('.hero-line', { scaleX: 0, duration: 0.6, transformOrigin: 'left', ease: 'reveal' }, '-=0.3')
      .from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.5, ease: 'luxury' }, '-=0.2')
      .from('.hero-btns > *', { opacity: 0, y: 20, stagger: 0.1, duration: 0.5 }, '-=0.2')
      .from('.hero-stat', { opacity: 0, y: 30, stagger: 0.08, duration: 0.4 }, '-=0.2')
    
    return tl
  } catch (err) {
    console.warn('Hero animations failed:', err)
    return null
  }
}

// 2. Scroll animations for reveal elements
export const initScrollAnimations = () => {
  try {
    ScrollTrigger.batch('.gsap-reveal', {
      onEnter: elements => gsap.fromTo(elements, 
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'luxury' }
      ),
      start: 'top 88%',
      once: true
    })
  } catch (err) {
    console.warn('Scroll animations failed:', err)
  }
}

// 3. Program cards animation
export const initProgramCards = (sectionRef) => {
  try {
    if (!sectionRef?.current) return
    
    gsap.fromTo('.program-card', 
      { opacity: 0, y: 80, rotateX: 15 },
      { opacity: 1, y: 0, rotateX: 0, stagger: 0.07, duration: 0.7, ease: 'luxury',
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 70%',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Program cards animation failed:', err)
  }
}

// 4. Trainer cards animation
export const initTrainerCards = (sectionRef) => {
  try {
    if (!sectionRef?.current) return
    
    const scrollTrigger = {
      trigger: sectionRef.current,
      start: 'top 70%',
      once: true
    }
    
    gsap.fromTo('.trainer-card:nth-child(1)', { x: -80, opacity: 0 }, {
      opacity: 1, x: 0, duration: 0.7, ease: 'luxury',
      scrollTrigger: { ...scrollTrigger, delay: 0 }
    })
    
    gsap.fromTo('.trainer-card:nth-child(2)', { y: 80, opacity: 0 }, {
      opacity: 1, y: 0, duration: 0.7, ease: 'luxury',
      scrollTrigger: { ...scrollTrigger, delay: 0.15 }
    })
    
    gsap.fromTo('.trainer-card:nth-child(3)', { x: 80, opacity: 0 }, {
      opacity: 1, x: 0, duration: 0.7, ease: 'luxury',
      scrollTrigger: { ...scrollTrigger, delay: 0.3 }
    })
  } catch (err) {
    console.warn('Trainer cards animation failed:', err)
  }
}

// 5. Counter animation for Trust section
export const initCounterAnimation = (elements) => {
  try {
    ScrollTrigger.create({
      trigger: '.trust-grid',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        // This would integrate with react-countup in a real implementation
        elements.forEach(element => {
          gsap.to({ value: 0 }, {
            value: parseInt(element.textContent),
            duration: 2,
            ease: 'power2.out',
            onUpdate: function() {
              element.textContent = Math.floor(this.targets()[0].value)
            }
          })
        })
      }
    })
  } catch (err) {
    console.warn('Counter animation failed:', err)
  }
}

// 6. Mouse parallax for hero section
export const initParallaxHero = () => {
  try {
    window.addEventListener('mousemove', (e) => {
      const xPercent = (e.clientX / window.innerWidth - 0.5) * 100
      const yPercent = (e.clientY / window.innerHeight - 0.5) * 100
      gsap.to('.hero-bg-gradient', { x: xPercent * -0.08, y: yPercent * -0.05, duration: 1, ease: 'power1.out' })
      gsap.to('.hero-visual', { x: xPercent * 0.06, y: yPercent * 0.04, duration: 1.2, ease: 'power1.out' })
    })
  } catch (err) {
    console.warn('Parallax hero failed:', err)
  }
}

// 7. Section dividers animation
export const initSectionDividers = () => {
  try {
    gsap.utils.toArray('.section-divider').forEach(line => {
      gsap.fromTo(line, { scaleX: 0 }, {
        scaleX: 1, transformOrigin: 'left', duration: 1.2, ease: 'reveal',
        scrollTrigger: { trigger: line, start: 'top 85%', once: true }
      })
    })
  } catch (err) {
    console.warn('Section dividers animation failed:', err)
  }
}

// 8. Text split animation
export const initTextSplitAnimation = (selector) => {
  try {
    const split = new SplitText(selector, { type: 'chars,words' })
    gsap.fromTo(split.chars,
      { opacity: 0, y: 40, rotateX: -90 },
      { opacity: 1, y: 0, rotateX: 0, stagger: 0.02, duration: 0.5, ease: 'luxury',
        scrollTrigger: { trigger: selector, start: 'top 80%', once: true }
      }
    )
  } catch (err) {
    console.warn('Text split animation failed:', err)
  }
}

// Legacy functions for backward compatibility
export const textRevealGSAP = (element) => {
  try {
    return gsap.fromTo(element, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Text reveal failed:', err)
    return null
  }
}

export const staggerTextRevealGSAP = (container) => {
  try {
    const chars = container.textContent.split('')
    container.innerHTML = chars.map(char => 
      char === ' ' ? '&nbsp;' : `<span class="char">${char}</span>`
    ).join('')
    
    return gsap.fromTo(container.querySelectorAll('.char'),
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.02,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Stagger text reveal failed:', err)
    return null
  }
}

export const parallaxGSAP = (element, speed = 0.5) => {
  try {
    return gsap.to(element, {
      y: -speed * (element.offsetHeight - window.innerHeight),
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        once: true
      }
    })
  } catch (err) {
    console.warn('Parallax failed:', err)
    return null
  }
}

export const fadeInOnScrollGSAP = (element) => {
  try {
    return gsap.fromTo(element,
      { opacity: 0 },
      { 
        opacity: 1, 
        duration: 1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Fade in on scroll failed:', err)
    return null
  }
}

export const scaleInOnScrollGSAP = (element) => {
  try {
    return gsap.fromTo(element,
      { opacity: 0, scale: 0.8 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Scale in on scroll failed:', err)
    return null
  }
}

export const slideInLeftGSAP = (element) => {
  try {
    return gsap.fromTo(element,
      { opacity: 0, x: -100 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Slide in left failed:', err)
    return null
  }
}

export const slideInRightGSAP = (element) => {
  try {
    return gsap.fromTo(element,
      { opacity: 0, x: 100 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Slide in right failed:', err)
    return null
  }
}

export const staggerGSAP = (elements) => {
  try {
    return gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: elements[0]?.parentElement,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          once: true
        }
      }
    )
  } catch (err) {
    console.warn('Stagger failed:', err)
    return null
  }
}

export const glowEffectGSAP = (element) => {
  try {
    return gsap.to(element, {
      boxShadow: '0 0 30px rgba(201, 168, 76, 0.5)',
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        once: true
      }
    })
  } catch (err) {
    console.warn('Glow effect failed:', err)
    return null
  }
}

export const counterGSAP = (element, target, duration = 2) => {
  try {
    return gsap.to({ value: 0 }, {
      value: target,
      duration: duration,
      ease: 'power2.out',
      onUpdate: function() {
        element.textContent = Math.floor(this.targets()[0].value)
      },
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        once: true
      }
    })
  } catch (err) {
    console.warn('Counter failed:', err)
    return null
  }
}

export const timelineGSAP = (elements) => {
  try {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: elements[0]?.parentElement,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
        once: true
      }
    })

    tl.fromTo(elements[0], 
      { opacity: 0, x: -50 }, 
      { opacity: 1, x: 0, duration: 1 }
    )
    .fromTo(elements[1], 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1 }, 
      '-=0.5'
    )
    .fromTo(elements[2], 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 1 }, 
      '-=0.5'
    )

    return tl
  } catch (err) {
    console.warn('Timeline failed:', err)
    return null
  }
}

export const magneticButtonGSAP = (button) => {
  try {
    const xTo = gsap.quickTo(button, 'x', { duration: 0.3, ease: 'power3.out' })
    const yTo = gsap.quickTo(button, 'y', { duration: 0.3, ease: 'power3.out' })

    button.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = button.getBoundingClientRect()
      const x = e.clientX - (left + width / 2)
      const y = e.clientY - (top + height / 2)
      xTo(x * 0.3)
      yTo(y * 0.3)
    })

    button.addEventListener('mouseleave', () => {
      xTo(0)
      yTo(0)
    })
  } catch (err) {
    console.warn('Magnetic button failed:', err)
  }
}

export const initializeAnimations = () => {
  try {
    gsap.from('.animate-fade-in', {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.1,
      ease: 'power2.out'
    })

    gsap.from('.animate-slide-in-left', {
      opacity: 0,
      x: -50,
      duration: 1,
      stagger: 0.1,
      ease: 'power2.out'
    })

    gsap.from('.animate-slide-in-right', {
      opacity: 0,
      x: 50,
      duration: 1,
      stagger: 0.1,
      ease: 'power2.out'
    })
  } catch (err) {
    console.warn('Initialize animations failed:', err)
  }
}

export const cleanupAnimations = () => {
  try {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    gsap.killTweensOf('*')
  } catch (err) {
    console.warn('Cleanup animations failed:', err)
  }
}

export const createHeroTimeline = (heroRef) => {
  try {
    const tl = gsap.timeline({
      paused: true,
      defaults: { duration: 0.6, ease: 'power3.out' }
    })

    tl.to('.hero-tag', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, 0)

    tl.to('.forge-word', {
      x: 0,
      skewX: 0,
      duration: 0.8,
      ease: 'back.out(1.7)'
    }, 0.3)

    tl.to('.your-word', {
      y: 0,
      duration: 0.6,
      ease: 'bounce.out'
    }, 0.5)

    tl.to('.legacy-word', {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: 'back.out(1.2)'
    }, 0.7)

    tl.to('.hero-divider', {
      scaleX: 1,
      duration: 0.6,
      ease: 'power2.out'
    }, 0.9)

    tl.to('.hero-subtitle', {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, 1.0)

    tl.to('.hero-cta-primary', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out'
    }, 1.2)
    
    tl.to('.hero-cta-secondary', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out'
    }, 1.3)

    tl.to('.hero-stats', {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out'
    }, 1.5)

    return tl
  } catch (err) {
    console.warn('Hero timeline failed:', err)
    return null
  }
}

export const createMouseParallax = (heroRef, visualRef) => {
  try {
    return gsap.to([heroRef, visualRef], {
      x: (self) => self.targets[0] === heroRef ? -self.mouseX * 0.02 : self.mouseX * 0.015,
      y: (self) => self.targets[0] === heroRef ? -self.mouseY * 0.02 : self.mouseY * 0.012,
      duration: 0.5,
      ease: 'power2.out',
      paused: true
    })
  } catch (err) {
    console.warn('Mouse parallax failed:', err)
    return null
  }
}

export const createScrollIndicatorAnimation = (scrollIndicatorRef) => {
  try {
    return ScrollTrigger.create({
      trigger: '#home',
      start: 'top top',
      end: '+=100px',
      onUpdate: (self) => {
        gsap.to(scrollIndicatorRef, {
          opacity: 1 - self.progress,
          duration: 0.3
        })
      }
    })
  } catch (err) {
    console.warn('Scroll indicator animation failed:', err)
    return null
  }
}