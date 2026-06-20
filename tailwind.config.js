/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#A11818',
          redDark: '#800808',
          green: '#0F4A24',
          greenDark: '#093318',
          gold: '#D4AF37',
          goldDark: '#B59410',
          cream: '#FAF8F5',
          creamDark: '#F7F4EF',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
