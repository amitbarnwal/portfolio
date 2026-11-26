/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F5F1EA',
        surface: '#FBF9F5',
        ink: { DEFAULT: '#1C1A17', soft: '#4A453F', muted: '#857D73' },
        line: '#E2DBD0',
        plum: { DEFAULT: '#6E2A4F', light: '#8C3D66', wash: '#F0E4EA' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
