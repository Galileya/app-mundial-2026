/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mundial-green': '#1a472a',
        'mundial-gold': '#d4af37',
      }
    },
  },
  plugins: [],
}
