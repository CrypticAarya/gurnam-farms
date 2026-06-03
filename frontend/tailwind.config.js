/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'light-green': 'var(--color-light-green)',
        'dark-green': 'var(--color-dark-green)',
        'farm-green': 'var(--color-farm-green)',
        'yellow-primary': 'var(--color-yellow-primary)',
        'cream': 'var(--color-cream)',
        'earth-brown': 'var(--color-earth-brown)',
        'charcoal': 'var(--color-charcoal)',
        'luxury-gray': 'var(--color-luxury-gray)',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        heading: ['"Playfair Display"', 'serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px', // Standard premium border radius
        '4xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      boxShadow: {
        'luxury': '0 30px 60px -20px rgba(0,0,0,0.06)',
        'luxury-hover': '0 40px 80px -20px rgba(0,0,0,0.12)',
        'inner-light': 'inset 0 1px 0 0 rgba(255,255,255,0.2)',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E\")",
      }
    },
  },
  plugins: [],
}
