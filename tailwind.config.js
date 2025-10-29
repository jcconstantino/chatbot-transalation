/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pcc-green': {
          800: '#1f5f3f',
          600: '#2d7a4f',
        }
      }
    },
  },
  plugins: [],
}
