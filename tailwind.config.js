/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Business-day palette: each section takes its color from a time of day.
        ink: '#241844',        // text, dark sections, bars
        'ink-soft': '#5B5077', // secondary text on white
        'rule-soft': '#D9D3E6',
        sky: '#BFE3F2',        // morning
        mist: '#E4F3FA',       // quiet button on white
        sun: '#FFD84D',        // midday, highlight on ink
        flame: '#F2682C',      // evening
        plum: '#7A2E6B',       // overnight, accent on white
        rose: '#F2A7B5',       // behind the guest check
        lilac: '#C9BFE6',      // secondary text on ink
        check: '#FFFDF2',      // guest check paper
        pen: '#1D2B7A',        // handwriting on the check
        stamp: '#B3201F',      // red print on the check
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'schibsted-fallback', 'Arial', 'sans-serif'],
        hand: ['"Reenie Beanie"', 'cursive'],
      },
    },
  },
  plugins: [],
}
