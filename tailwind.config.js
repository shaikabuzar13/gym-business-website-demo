/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        black: '#050505',
        dark: '#0a0a0a',
        card: '#111111',
        border: '#1e1e1e',
        red: { DEFAULT: '#e8003d', light: '#ff1a4f', dark: '#b0002e' },
        gold: { DEFAULT: '#c9a84c', light: '#e8c86e', dark: '#9a7d30' },
        white: '#f5f5f0',
        muted: '#888888',
      },
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        heading: ['Barlow Condensed', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
      },
      fontDisplay: 'swap',
      fontSize: {
        'hero': 'clamp(56px, 14vw, 140px)',
        'title': 'clamp(40px, 8vw, 84px)',
        'subtitle': 'clamp(32px, 4vw, 56px)',
        'card-title': 'clamp(18px, 4vw, 26px)',
        'body': 'clamp(14px, 3.5vw, 16px)',
      },
      animation: {
        'marquee': 'marquee 22s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'line-grow': 'lineGrow 1.2s ease forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 168, 76, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201, 168, 76, 0.6)' },
        },
        lineGrow: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(201, 168, 76, 0.3)',
        'glow-lg': '0 0 40px rgba(201, 168, 76, 0.5)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}