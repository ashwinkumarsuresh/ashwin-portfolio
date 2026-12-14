/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sketchbook palette. Contrast is measured on paper (WCAG AA needs 4.5:1).
        paper: '#FAF7F0',   // background
        ink: '#20221F',     // text, 14.98:1
        rust: '#854324',    // single accent, 6.95:1 (re-verify if changed)
        'ink-soft': '#54544e', // secondary text, 7.12:1
        'rule-soft': '#d0cbbd',
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', 'Arial', 'sans-serif'],
        display: ['Fraunces', 'fraunces-fallback', 'Georgia', 'serif'],
        serif: ['Newsreader', 'newsreader-fallback', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
