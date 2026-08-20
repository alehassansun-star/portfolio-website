
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      colors: {
        darkBg: '#05050A',
        neonBlue: '#00F0FF',
        neonPurple: '#8A2BE2',
      }
    },
  },
  plugins: [],
}