/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        iob: {
          red: '#e31837',
          blue: '#004b8f',
          lightBlue: '#0082c6',
          bg: '#f8f9fa'
        }
      }
    },
  },
  plugins: [],
}
