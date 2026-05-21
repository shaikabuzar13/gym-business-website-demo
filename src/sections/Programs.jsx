import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { SectionTag } from '../components/ui/SectionTag'
import { MagneticButton } from '../components/ui/MagneticButton'
import { ProgramCard } from '../components/ui/ProgramCard'
import { ELITE_PROGRAMS } from '../utils/constants'
import SwiperCore from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

gsap.registerPlugin(ScrollTrigger)


const Programs = () => {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // GSAP ScrollTrigger animations for staggered card entrance
      gsap.fromTo(cardsRef.current,
        {
          opacity: 0,
          y: 60
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
            once: true
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="programs" className="py-20 bg-border">
      <div className="container mx-auto px-6">
        {/* Section Header Row */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <SectionTag text="PROGRAMS" />
            <motion.h2
              className="text-title font-display font-bold text-white mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              ELITE PROGRAMS
            </motion.h2>
          </div>
          <MagneticButton variant="outline" className="text-white border-white hover:bg-white hover:text-black">
            View All Programs →
          </MagneticButton>
        </div>

        {/* Desktop Grid - 4 columns × 2 rows */}
        <div className="hidden lg:grid grid-cols-4 gap-[1px] bg-border">
          {ELITE_PROGRAMS.map((program, index) => (
            <div
              key={program.id}
              ref={el => cardsRef.current[index] = el}
              className="bg-card"
            >
              <ProgramCard
                number={program.number}
                icon={program.icon}
                name={program.name}
                description={program.description}
                tag={program.tag}
                color={program.color}
              />
            </div>
          ))}
        </div>

        {/* Tablet Grid - 2 columns × 4 rows */}
        <div className="hidden md:grid md:grid-cols-2 gap-[1px] bg-border lg:hidden">
          {ELITE_PROGRAMS.map((program, index) => (
            <div
              key={program.id}
              ref={el => cardsRef.current[index] = el}
              className="bg-card"
            >
              <ProgramCard
                number={program.number}
                icon={program.icon}
                name={program.name}
                description={program.description}
                tag={program.tag}
                color={program.color}
              />
            </div>
          ))}
        </div>

        {/* Mobile Swiper */}
        <div className="md:hidden">
          <Swiper
            slidesPerView={1.2}
            spaceBetween={16}
            centeredSlides={true}
            pagination={{
              el: '.custom-pagination',
              clickable: true,
              dynamicBullets: false,
              renderBullet: (index, className) => {
                return `<span class="${className} w-[5px] h-[5px] bg-white/30 rounded-full transition-all duration-300 ${index === 0 ? '!w-[20px] !bg-red' : ''}"></span>`
              }
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                spaceBetween: 20
              }
            }}
            className="pb-8"
          >
            {ELITE_PROGRAMS.map((program) => (
              <SwiperSlide key={program.id} className="bg-card rounded-lg overflow-hidden">
                <ProgramCard
                  number={program.number}
                  icon={program.icon}
                  name={program.name}
                  description={program.description}
                  tag={program.tag}
                  color={program.color}
                />
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom Pagination */}
          <div className="flex justify-center mt-6 space-x-2 custom-pagination" />
        </div>
      </div>
    </section>
  )
}

export { Programs }