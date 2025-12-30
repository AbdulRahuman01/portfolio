/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#050505",
        secondary: "#FFFFFF",
        accent: "#6366F1",
        muted: "#9CA3AF",
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'], // For Headings
        sans: ['Inter', 'sans-serif'],    // For Paragraphs/Nav
      },
    },
  },
  plugins: [],
}