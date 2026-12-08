/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: '18px' },
    extend: {
      colors: {
        ink: '#08241F',
        deep: '#0D3A30',
        deeper: '#082B24',
        mint: { DEFAULT: '#5CC593', soft: '#E7F6EE' },
        gold: { DEFAULT: '#E9B949', dark: '#B98A1F', deep: '#B7861A' },
        paper: '#F8FBF9',
        line: '#D6E7DF',
        muted: '#4A665D',
        sage: { DEFAULT: '#BFDACE', light: '#CDE6DA', pale: '#E3F2EA', dim: '#8EB1A4' },
        forest: '#14574A',
        wa: { DEFAULT: '#13843F', hover: '#0F6E34' },
        now: '#1FA45B',
        online: { DEFAULT: '#3B82F6', deep: '#2F6FE0' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Trebuchet MS"', 'system-ui', 'sans-serif'],
        body: ['Figtree', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      maxWidth: { wrap: '1120px' },
      screens: { md: '860px' },
      borderRadius: { '4xl': '26px' },
      boxShadow: {
        btn: '0 6px 0 #B98A1F',
        'btn-press': '0 2px 0 #B98A1F',
        panel: '0 18px 44px -24px rgba(8,36,31,.4)',
        phone: '0 40px 70px -30px rgba(0,0,0,.7), 0 0 0 2px #1d2a27',
        float: '0 14px 30px -12px rgba(0,0,0,.5)',
      },
      keyframes: {
        pulse2: { '50%': { opacity: '.25' } },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        pulse2: 'pulse2 1.4s infinite',
        floaty: 'floaty 5s ease-in-out infinite',
        'floaty-slow': 'floaty 6.5s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
