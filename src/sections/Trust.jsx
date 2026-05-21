import React from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionTag } from '../components/ui/SectionTag'

const Trust = () => {
  const metrics = [
    {
      number: '3,200+',
      label: 'Active Members',
      subtitle: 'Growing daily',
      suffix: '+'
    },
    {
      number: '15+',
      label: 'Certified Trainers',
      subtitle: 'International certifications',
      suffix: '+'
    },
    {
      number: '₹2Cr+',
      label: 'Equipment Value',
      subtitle: 'Premium imported machines',
      suffix: '+'
    },
    {
      number: '97%',
      label: 'Satisfaction Rate',
      subtitle: 'Member survey verified',
      suffix: '%'
    }
  ]

  const badges = [
    { icon: '🏆', text: 'Award Winning' },
    { icon: '🔒', text: 'Certified Gym' },
    { icon: '⭐', text: 'Google 4.9 Rating' },
    { icon: '📍', text: "Kurnool's #1" }
  ]

  return (
    <section className="py-20 bg-[var(--dark)] border-t border-b border-gray-800">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-left mb-16">
          <ScrollReveal>
            <SectionTag text="WHY IRONPEAK" />
          </ScrollReveal>
          <ScrollReveal>
            <h2 className="text-title font-heading font-bold text-white mt-8">
              BUILT ON RESULTS
            </h2>
          </ScrollReveal>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-800">
          {metrics.map((metric, index) => (
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
              <div className="trust-metric-card group">
                <div className="metric-number">
                  {metric.number}
                  <span className="metric-suffix">{metric.suffix}</span>
                </div>
                <div className="metric-label">{metric.label}</div>
                <div className="metric-subtitle">{metric.subtitle}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="trust-badges mt-16">
          {badges.map((badge, index) => (
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
              <div className="trust-badge">
                <span className="badge-icon">{badge.icon}</span>
                <span className="badge-text">{badge.text}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style jsx>{`
        .trust-metric-card {
          padding: 48px 32px;
          text-align: center;
          background: var(--dark);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .trust-metric-card:hover {
          background: #111;
        }

        .trust-metric-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #e83d3d;
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .trust-metric-card:hover::before {
          transform: scaleX(1);
        }

        .metric-number {
          font-family: 'font-display', sans-serif;
          font-size: 72px;
          font-weight: bold;
          color: white;
          letter-spacing: 1px;
          line-height: 1;
          margin-bottom: 16px;
          text-shadow: 0 0 30px rgba(232, 61, 61, 0.5);
          transition: text-shadow 0.3s ease;
        }

        .trust-metric-card:hover .metric-number {
          text-shadow: 0 0 30px rgba(232, 61, 61, 0.8);
        }

        .metric-suffix {
          color: #e83d3d;
          font-size: 48px;
          margin-left: 8px;
        }

        .metric-label {
          font-size: 20px;
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
        }

        .metric-subtitle {
          font-size: 14px;
          color: #666;
        }

        .trust-badges {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 2px;
          flex-wrap: wrap;
        }

        .trust-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .trust-badge:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .badge-icon {
          font-size: 18px;
        }

        .badge-text {
          font-size: 14px;
          color: #999;
        }

        /* Border between metric cards */
        .grid > div:not(:last-child) {
          border-right: 1px solid #333;
        }

        @media (max-width: 768px) {
          .trust-metric-card {
            padding: 32px 20px;
          }

          .metric-number {
            font-size: 52px;
          }

          .metric-suffix {
            font-size: 32px;
          }

          .metric-label {
            font-size: 16px;
          }

          .trust-badge {
            padding: 8px 16px;
          }

          .badge-text {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  )
}

export { Trust }