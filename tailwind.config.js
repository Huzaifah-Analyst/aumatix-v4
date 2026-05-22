/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#efe9d8',
        'paper-2': '#e6dfca',
        ink: '#0e0d0a',
        'ink-soft': '#3a3528',
        lime: '#c8ff2a',
        'lime-deep': '#9bd116',
        berry: '#ff3d6e',
        rule: 'rgba(14, 13, 10, 0.1)',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      }
    },
  },
  plugins: [],
}
