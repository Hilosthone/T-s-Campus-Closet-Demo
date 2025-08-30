/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brown: '#8B4513', // SaddleBrown
        darkbrown: '#5C3317',
      },
    },
  },
  plugins: [],
}
