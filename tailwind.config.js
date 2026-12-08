/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        elevated: 'rgb(var(--elevated) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          secondary: 'rgb(var(--ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
        },
        cure: {
          DEFAULT: 'rgb(var(--cure) / <alpha-value>)',
          ink: 'rgb(var(--cure-ink) / <alpha-value>)',
        },
        symptom: {
          DEFAULT: 'rgb(var(--symptom) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--ink) / 0.11)',
          strong: 'rgb(var(--ink) / 0.22)',
        },
      },
      fontFamily: {
        ar: ['"IBM Plex Sans Arabic"', 'system-ui', '-apple-system', 'sans-serif'],
        en: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 1px 2px rgb(20 21 23 / 0.04), 0 8px 24px -12px rgb(20 21 23 / 0.10)',
        'editorial-lg': '0 12px 36px -14px rgb(20 21 23 / 0.16)',
      },
    },
  },
  plugins: [],
};
