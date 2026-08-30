/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mythic: {
          black: '#050505',
          charcoal: '#0D110D',
          darkGreen: '#123524',
          deepEmerald: '#0B2418',
          forest: '#1B4A32',
          lightGreen: '#6FAF82',
          mint: '#A3D9B1',
          ivory: '#F5F1E6',
          border: 'rgba(111, 175, 130, 0.25)',
          borderHover: 'rgba(111, 175, 130, 0.65)',
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Playfair Display', 'Georgia', 'serif'],
        display: ['Cinzel Decorative', 'Cinzel', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'emerald-sm': '0 0 12px rgba(111, 175, 130, 0.25)',
        'emerald-md': '0 0 25px rgba(27, 74, 50, 0.5)',
        'emerald-lg': '0 0 45px rgba(18, 53, 36, 0.7)',
        'emerald-glow': '0 0 35px rgba(111, 175, 130, 0.4)',
        'emerald-inset': 'inset 0 0 15px rgba(111, 175, 130, 0.2)',
        'royal-card': '0 10px 30px -10px rgba(5, 5, 5, 0.9), 0 0 18px rgba(18, 53, 36, 0.5)',
        'royal-hover': '0 15px 40px -10px rgba(5, 5, 5, 0.95), 0 0 25px rgba(111, 175, 130, 0.4), 0 0 40px rgba(18, 53, 36, 0.6)',
      },
      backgroundImage: {
        'emerald-gradient': 'linear-gradient(135deg, #A3D9B1 0%, #6FAF82 40%, #1B4A32 80%, #123524 100%)',
        'emerald-gradient-subtle': 'linear-gradient(180deg, rgba(27, 74, 50, 0.35) 0%, rgba(13, 17, 13, 0.9) 100%)',
        'emerald-card': 'linear-gradient(180deg, rgba(18, 53, 36, 0.4) 0%, rgba(13, 17, 13, 0.95) 100%)',
        'radial-emerald': 'radial-gradient(circle at center, rgba(111, 175, 130, 0.18) 0%, transparent 70%)',
        'mythic-dark': 'linear-gradient(180deg, #050505 0%, #0D110D 50%, #050505 100%)',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '0.85', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(111, 175, 130, 0.25)' },
          '50%': { boxShadow: '0 0 30px rgba(111, 175, 130, 0.5), 0 0 45px rgba(18, 53, 36, 0.55)' },
        },
      },
    },
  },
  plugins: [],
}
