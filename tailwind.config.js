/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#000000',
          soft: '#0F0E0D',
          raised: '#161513',
          border: 'rgba(246,240,230,0.12)',
        },
        paper: {
          DEFAULT: '#F6F0E6',
          soft: '#EFE7D8',
          raised: '#FFFFFF',
          border: 'rgba(0,0,0,0.14)',
        },
        gold: {
          100: '#FBF1D2',
          200: '#F0D9A3',
          300: '#E8C98A',
          400: '#DDB56C',
          500: '#DDB56C',
          600: '#9D7130',
          700: '#7D5822',
          900: '#4A3200',
        },
        olive: {
          DEFAULT: '#3E4A2F',
          soft: '#4B5939',
        },
        ivory: {
          DEFAULT: '#F6F0E6',
          muted: 'rgba(246,240,230,0.74)',
        },
        charcoal: {
          DEFAULT: '#000000',
          muted: 'rgba(20,17,13,0.78)',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.55rem, 5.2vw, 4.85rem)', { lineHeight: '1.04', letterSpacing: '0.002em' }],
        'display-lg': ['clamp(1.9rem, 3.4vw, 3rem)', { lineHeight: '1.08', letterSpacing: '0.002em' }],
        'display-md': ['clamp(1.5rem, 2.2vw, 2.05rem)', { lineHeight: '1.12', letterSpacing: '0.002em' }],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #FFFFFF -30%, #DDB56C 28%, #9D7130 72%, #DDB56C 112%)',
        'gold-line': 'linear-gradient(90deg, transparent, #DDB56C, transparent)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(201,162,39,0.25), 0 8px 30px -8px rgba(201,162,39,0.35)',
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.5)',
      },
      transitionTimingFunction: {
        signature: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
