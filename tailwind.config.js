/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vintage: {
          cream: '#f4e4d4',
          sand: '#e8d5c4',
          brown: '#5a4a3a',
          taupe: '#7a6a5a',
          gold: '#8b6f47',
          tan: '#d4a574',
        }
      }
    },
  },
  plugins: [],
}