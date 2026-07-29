/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sapo: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0088ff',
          600: '#0070e0',
          700: '#005bb5',
        },
        misa: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ec1c24',
          600: '#d0121a',
          700: '#ab0b12',
        }
      }
    },
  },
  plugins: [],
}
