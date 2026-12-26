/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      // Sampled from the clinic logo: green script, red calligraphic drop, gold star.
      colors: {
        ink: { DEFAULT: '#10261d', soft: '#446054' },
        leaf: {
          50: '#f1f8f4',
          100: '#dff0e6',
          200: '#bcdfca',
          300: '#8cc6a4',
          400: '#55a679',
          500: '#2b8a57',
          600: '#1b7145',
          700: '#145a37',
          800: '#0f472c',
          900: '#0b3623',
          950: '#072417',
        },
        crimson: { 500: '#dc2430', 600: '#c01722', 700: '#9d111b' },
        star: { 300: '#f8cf74', 400: '#f2b233', 500: '#d98f0c' },
      },
      fontFamily: {
        sans: ['var(--font-body)'],
        display: ['var(--font-display)'],
        urdu: ['var(--font-urdu)', 'serif'],
        quran: ['var(--font-quran)', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(11 54 35 / .05), 0 12px 32px -16px rgb(11 54 35 / .22)',
        lift: '0 2px 4px rgb(11 54 35 / .06), 0 28px 56px -24px rgb(11 54 35 / .38)',
      },
    },
  },
  plugins: [],
}
