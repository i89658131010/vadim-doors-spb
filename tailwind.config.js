/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF9F0',
        stone: '#FFEFD2',
        line: '#EFDDC0',
        ink: '#17181C',
        muted: '#5A5550',
        oak: { DEFAULT: '#E0451C', dark: '#C2370F' },
        pine: '#123C3A',
        sun: '#FFC22E',
        sky: '#2D5BFF',
        mint: '#14A38B',
      },
      fontFamily: {
        sans: ['"Golos Text"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: { tightest: '-0.035em' },
      maxWidth: { page: '1240px' },
    },
  },
  plugins: [],
}
