/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        heading: ['Athene', 'serif'],
        body: ['"Acumin Pro"', 'sans-serif'], // Keep this if you add Acumin later
      },
    },
  },
  plugins: [],
}

