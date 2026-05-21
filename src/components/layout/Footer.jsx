import React from 'react'
import { ELITE_PROGRAMS } from '../../utils/constants'

const socials = [
  { short: 'IG', href: 'https://instagram.com' },
  { short: 'FB', href: 'https://facebook.com' },
  { short: 'YT', href: 'https://youtube.com' },
  { short: 'TW', href: 'https://twitter.com' },
]

const companyLinks = ['About Us', 'Our Trainers', 'Membership', 'Success Stories', 'Blog', 'Careers']
const quickLinks = ['Privacy Policy', 'Terms of Service', 'Refund Policy']

const Footer = () => {
  return (
    <footer
      style={{ background: '#050505', borderTop: '1px solid #1e1e1e' }}
      className="px-6 md:px-16 lg:px-24 pt-20 pb-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
        {/* Brand Column */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div
              style={{
                width: '40px', height: '40px',
                background: 'linear-gradient(135deg, #e8003d, #b3002e)',
              }}
            />
            <span
              style={{
                fontSize: '24px', fontWeight: 700, color: '#f5f5f0',
                fontFamily: '"Barlow Condensed", sans-serif',
                letterSpacing: '2px',
              }}
            >
              IRONPEAK
            </span>
          </div>

          <p style={{ fontSize: '14px', color: '#666', fontWeight: 300, lineHeight: '1.7', marginBottom: '24px' }}>
            Kurnool's premier fitness destination. Built for those who refuse ordinary.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-6">
            {socials.map((s) => (
              <a
                key={s.short}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center text-xs font-bold tracking-wider transition-all duration-300"
                style={{
                  width: '36px', height: '36px',
                  border: '1px solid #1e1e1e',
                  color: '#888',
                  fontFamily: '"Barlow Condensed", sans-serif',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#e8003d'
                  e.currentTarget.style.color = '#e8003d'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#1e1e1e'
                  e.currentTarget.style.color = '#888'
                }}
              >
                {s.short}
              </a>
            ))}
          </div>
        </div>

        {/* Programs Column */}
        <div>
          <p
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontSize: '11px',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: '#e8003d',
              fontWeight: 700,
              marginBottom: '20px',
            }}
          >
            PROGRAMS
          </p>
          <div className="flex flex-col gap-2">
            {ELITE_PROGRAMS.map((program) => (
              <a
                key={program.id}
                href={`#${program.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm font-light transition-colors duration-300"
                style={{ color: '#888' }}
                onMouseEnter={e => e.target.style.color = '#f5f5f0'}
                onMouseLeave={e => e.target.style.color = '#888'}
              >
                {program.name}
              </a>
            ))}
          </div>
        </div>

        {/* Company Column */}
        <div>
          <p
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontSize: '11px',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: '#e8003d',
              fontWeight: 700,
              marginBottom: '20px',
            }}
          >
            COMPANY
          </p>
          <div className="flex flex-col gap-2">
            {companyLinks.map((link, i) => (
              <a
                key={i}
                href="#"
                className="text-sm font-light transition-colors duration-300"
                style={{ color: '#888' }}
                onMouseEnter={e => e.target.style.color = '#f5f5f0'}
                onMouseLeave={e => e.target.style.color = '#888'}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Stay in Touch Column */}
        <div>
          <p
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontSize: '11px',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: '#e8003d',
              fontWeight: 700,
              marginBottom: '20px',
            }}
          >
            STAY IN THE ZONE
          </p>
          <p style={{ fontSize: '13px', color: '#666', fontWeight: 300, lineHeight: '1.6', marginBottom: '20px' }}>
            Get training tips, exclusive offers, and transformation stories.
          </p>

          <div className="flex gap-2 mb-6">
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1, padding: '12px 16px', fontSize: '13px',
                background: '#0a0a0a', border: '1px solid #1e1e1e',
                color: '#f5f5f0', outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = '#e8003d'}
              onBlur={e => e.target.style.borderColor = '#1e1e1e'}
            />
            <button
              style={{
                padding: '12px 20px', fontSize: '13px', fontWeight: 700,
                background: '#e8003d', color: '#fff', border: 'none', cursor: 'pointer',
                fontFamily: '"Barlow Condensed", sans-serif',
                letterSpacing: '2px',
              }}
            >
              →
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {quickLinks.map((link, i) => (
              <a
                key={i}
                href="#"
                className="text-sm font-light transition-colors duration-300"
                style={{ color: '#555' }}
                onMouseEnter={e => e.target.style.color = '#f5f5f0'}
                onMouseLeave={e => e.target.style.color = '#555'}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{ borderTop: '1px solid #1e1e1e', marginTop: '60px', paddingTop: '32px' }}
        className="flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <p style={{ fontSize: '12px', color: '#555', fontWeight: 300 }}>
          © 2025 IRONPEAK Fitness Pvt. Ltd. All rights reserved.
        </p>
        <p
          style={{
            fontSize: '11px', color: '#333', letterSpacing: '2px', textTransform: 'uppercase',
            fontFamily: '"Barlow Condensed", sans-serif',
          }}
        >
          Made with passion in India
        </p>
      </div>
    </footer>
  )
}

export { Footer }