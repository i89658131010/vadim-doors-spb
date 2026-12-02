/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F4F0',
        stone: '#ECE8E1',
        line: '#DFD9CE',
        ink: '#1A1918',
        muted: '#625E58',
        oak: { DEFAULT: '#9A7049', dark: '#7F5A38' },
        pine: '#242B27',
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
