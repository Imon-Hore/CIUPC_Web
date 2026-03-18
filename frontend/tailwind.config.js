/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',       // Dark Navy Blue
        secondary: '#06b6d4',     // Cyan
        accent: '#f97316',        // Orange
        success: '#22c55e',       // Green
        error: '#ef4444',         // Red
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
