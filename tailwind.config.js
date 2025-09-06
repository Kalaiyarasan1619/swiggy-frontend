/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")], // <-- Add this line
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'neon-purple': '#9333ea',
        'neon-pink': '#ec4899',
        'neon-blue': '#3b82f6',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(147, 51, 234, 0.5)',
        'neon-lg': '0 0 40px rgba(147, 51, 234, 0.7)',
      }
    },
  },
  plugins: [],
}
