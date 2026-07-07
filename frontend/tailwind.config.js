/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b'
        },
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          900: '#0f172a',
          950: '#0a0f1e'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(52,211,153,0.15), 0 8px 32px -8px rgba(52,211,153,0.25)',
        card: '0 4px 24px -4px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.06)'
      },
      backgroundImage: {
        'app-bg': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(52,211,153,0.08), transparent), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(34,211,238,0.05), transparent), linear-gradient(180deg, #0a0f1e 0%, #0d1424 100%)',
        aurora: 'linear-gradient(135deg, rgba(52,211,153,0.12) 0%, rgba(34,211,238,0.08) 50%, rgba(129,140,248,0.08) 100%)'
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' }
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};
