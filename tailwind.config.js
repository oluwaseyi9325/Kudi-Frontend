/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep indigo-navy — trust, night-call energy, not the generic near-black
        ink: {
          DEFAULT: '#0B1120',
          soft: '#0F1729',
        },
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          raised: 'rgb(var(--color-surface-raised) / <alpha-value>)',
          line: 'rgb(var(--color-surface-line) / <alpha-value>)',
        },
        // Warm amber — Naira, warmth, the human voice on the other end
        amber: {
          DEFAULT: '#E8A94D',
          soft: '#F0C078',
          deep: '#C88B34',
        },
        // Soft mint — settlement, success, money landed safely
        mint: {
          DEFAULT: '#4FD1AE',
          soft: '#7FE0C4',
        },
        coral: {
          DEFAULT: '#E8735A',
        },
        cream: 'rgb(var(--color-cream) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        phone: '0 40px 90px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.35)', opacity: '0' },
        },
        breatheSlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.35' },
          '50%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        breathe: 'breathe 2s ease-out infinite',
        breatheSlow: 'breatheSlow 2s ease-out infinite 0.4s',
      },
    },
  },
  plugins: [],
};
