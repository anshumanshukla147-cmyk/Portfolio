export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        glow: '0 12px 40px rgba(139, 12, 12, 0.16)',
        glass: '0 18px 50px rgba(0, 0, 0, 0.25)'
      },
      backgroundImage: {
        radialGlare: 'radial-gradient(circle at top left, rgba(139, 12, 12, 0.15), transparent 24%), radial-gradient(circle at bottom right, rgba(113, 18, 18, 0.18), transparent 28%)'
      },
      colors: {
        surface: '#08090d',
        accent: '#c92e2e',
        accent2: '#7f1d1d'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        glow: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '0.2' }
        },
        hue: {
          '0%': { filter: 'hue-rotate(0deg)' },
          '100%': { filter: 'hue-rotate(360deg)' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        glow: 'glow 4s ease-in-out infinite',
        hue: 'hue 20s linear infinite'
      }
    }
  },
  plugins: []
};
