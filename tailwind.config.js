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
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        blackhole: {
          void: '#02040a',
          singularity: '#000000',
          horizon: '#070a14',
          surface: '#0b0f1c',
          border: '#1e1b4b',
          glow: '#8b5cf6',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'glow-blackhole': '0 0 50px -10px rgba(139, 92, 246, 0.45), 0 0 25px -5px rgba(6, 182, 212, 0.3)',
        'glow-singularity': '0 0 35px 2px rgba(236, 72, 153, 0.35), inset 0 0 25px rgba(124, 58, 237, 0.4)',
        'glow-cyan': '0 0 30px -5px rgba(6, 182, 212, 0.4)',
        'glass-blackhole': '0 8px 32px 0 rgba(0, 0, 0, 0.85), inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
      },
      animation: {
        'spin-slow': 'spin 25s linear infinite',
        'event-horizon': 'eventHorizon 8s ease-in-out infinite alternate',
        'singularity-pulse': 'singularityPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'cosmic-float': 'cosmicFloat 6s ease-in-out infinite',
      },
      keyframes: {
        eventHorizon: {
          '0%': { transform: 'rotate(0deg) scale(1)', filter: 'hue-rotate(0deg)' },
          '50%': { transform: 'rotate(180deg) scale(1.05)', filter: 'hue-rotate(60deg)' },
          '100%': { transform: 'rotate(360deg) scale(1)', filter: 'hue-rotate(0deg)' },
        },
        singularityPulse: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(0.98)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        cosmicFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
