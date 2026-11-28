/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ['Fredoka', 'sans-serif'],
        quicksand: ['Quicksand', 'sans-serif'],
      },
      colors: {
        peach: {
          50: '#FFF5F2',
          100: '#FFEBE5',
          200: '#FFD7CC',
          300: '#FFBFAE',
          400: '#FFA08B',
          500: '#FF8066',
        },
        cream: {
          50: '#FFFAF5',
          100: '#FFF6EC',
          200: '#FEEDD9',
          300: '#FDE1C0',
          400: '#FBD2A2',
        },
        lavender: {
          50: '#F7F3FC',
          100: '#EEE6FA',
          200: '#DED0F5',
          300: '#C9B2EE',
          400: '#B090E4',
          500: '#946BD4',
        },
        mint: {
          50: '#F0FBF5',
          100: '#E1F7EC',
          200: '#C2EED7',
          300: '#9EE2BF',
          400: '#75D2A4',
          500: '#4EB884',
        },
        rosepastel: {
          100: '#FFE4E9',
          200: '#FFCCD6',
          300: '#FFA8BA',
          400: '#FF7D97',
        }
      },
      boxShadow: {
        'clay-sm': '4px 6px 12px rgba(180, 160, 190, 0.2), inset 2px 2px 4px rgba(255, 255, 255, 0.8), inset -2px -2px 4px rgba(0, 0, 0, 0.05)',
        'clay': '8px 12px 24px rgba(180, 160, 195, 0.28), inset 4px 5px 8px rgba(255, 255, 255, 0.85), inset -4px -5px 10px rgba(0, 0, 0, 0.07)',
        'clay-lg': '14px 20px 32px rgba(170, 150, 185, 0.3), inset 6px 8px 12px rgba(255, 255, 255, 0.9), inset -6px -8px 14px rgba(0, 0, 0, 0.08)',
        'clay-btn': '6px 8px 16px rgba(175, 145, 180, 0.3), inset 3px 4px 6px rgba(255, 255, 255, 0.85), inset -3px -4px 8px rgba(0, 0, 0, 0.1)',
        'clay-btn-pressed': '2px 3px 6px rgba(175, 145, 180, 0.25), inset -2px -3px 4px rgba(255, 255, 255, 0.85), inset 2px 3px 6px rgba(0, 0, 0, 0.12)',
        'clay-inset': 'inset 5px 6px 12px rgba(0, 0, 0, 0.08), inset -5px -6px 12px rgba(255, 255, 255, 0.95)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-mid': 'floatMid 4s ease-in-out infinite',
        'float-reverse': 'floatRev 5s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'wiggle': 'wiggle 1.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        floatMid: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(-3deg)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(12px) rotate(2deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
