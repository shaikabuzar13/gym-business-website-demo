import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { TrainerCard } from '../components/ui/TrainerCard';
import { SectionTag } from '../components/ui/SectionTag';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const trainers = [
  {
    name: 'RAHUL SHARMA',
    role: 'Head of Strength & Powerlifting',
    specialty: 'Progressive overload systems',
    experience: '10+ years',
    clients: '500+',
    certification: 'NSCA Certified',
    accentColor: '#e8003d',
    bio: 'National-level powerlifter turned coach. Specialises in progressive overload systems.'
  },
  {
    name: 'PRIYA NAIR',
    role: 'Nutrition & Transformation Coach',
    specialty: 'Sports nutrition',
    experience: '8+ years',
    clients: '800+',
    certification: 'INFS Certified',
    accentColor: '#059669',
    bio: 'Certified sports nutritionist. Engineered 800+ body transformations across India.'
  },
  {
    name: 'ARJUN REDDY',
    role: 'HIIT & Athletic Performance',
    specialty: 'Speed, power, functional movement',
    experience: '6+ years',
    clients: '600+',
    certification: 'ACE Certified',
    accentColor: '#c9a84c',
    bio: 'Former national sprinter. Builds athletes using speed, power, and functional movement.'
  }
];

const Trainers = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Animate cards with staggered entrance
      cardsRef.current.forEach((card, index) => {
        if (!card) return

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 50,
            rotationX: 15
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
              once: true
            }
          }
        );
      });
    }, sectionRef)

    return () => ctx.revert()
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 md:px-8 lg:px-16 bg-background dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <SectionTag text="THE COACHES" />
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-left mt-4 tracking-tight">
            Meet Your Mentors
          </h2>
        </div>

        {/* Trainer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-6">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="trainer-card-wrapper"
            >
              <TrainerCard
                name={trainer.name}
                role={trainer.role}
                specialty={trainer.specialty}
                experience={trainer.experience}
                clients={trainer.clients}
                certification={trainer.certification}
                accentColor={trainer.accentColor}
                stats={[
                  { label: 'Experience', value: trainer.experience },
                  { label: 'Clients', value: trainer.clients },
                  { label: 'Certified', value: trainer.certification.split(' ')[0] }
                ]}
                bio={trainer.bio}
              />
            </div>
          ))}
        </div>

        {/* Section Bottom */}
        <div className="mt-20 pt-8 border-t border-border dark:border-gray-800 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Want to join our coaching team?
          </p>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span>Apply Now</span>
            <svg 
              className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export { Trainers };