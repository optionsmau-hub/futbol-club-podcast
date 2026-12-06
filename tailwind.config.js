/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f3e8cf',
        teal: {
          DEFAULT: '#5fa39a',
          dark: '#3d7870',
        },
        mustard: '#e3a23b',
        rust: '#c3581f',
        maroon: {
          DEFAULT: '#7a2a2a',
          dark: '#4a1818',
        },
        ink: '#1f2422',
      },
      fontFamily: {
        display: ['"Bungee"', 'cursive'],
        body: ['"Rubik"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
