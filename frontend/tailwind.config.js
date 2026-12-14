/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#040814',
          navy: '#070e22',
          navyLight: '#0c1836',
          card: '#0f1c3d',
          border: '#1e3264',
          gold: '#f59e0b',
          brightGold: '#fbbf24',
          orange: '#f97316',
          deepOrange: '#ea580c',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'sparkle': 'sparkle 2.5s ease-in-out infinite',
        'pulse-slow': 'pulse 3.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite'
      },
      keyframes: {
        sparkle: {
          '0%, 100%': { opacity: '0.75', transform: 'scale(0.96)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      }
    },
  },
  plugins: [],
};
