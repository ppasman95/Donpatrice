/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Playfair Display"', 'serif'],
        'sans': ['Lato', 'system-ui', 'sans-serif'],
      },
      colors: {
        'coffee': {
          50: '#fdf8f3',
          100: '#f8e8d8',
          200: '#f1d4b8',
          300: '#e5b88a',
          400: '#d99559',
          500: '#c17a3a',
          600: '#a6652f',
          700: '#8a5128',
          800: '#704326',
          900: '#5c3721',
        },
      },
    },
  },
  plugins: [],
}
