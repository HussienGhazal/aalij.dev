/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./scripts/prerender.mjs",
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
          DEFAULT: 'rgb(var(--ink) / 0.10)',
          strong: 'rgb(var(--ink) / 0.22)',
        },
      },
      fontFamily: {
        ar: ['"IBM Plex Sans Arabic"', 'system-ui', '-apple-system', 'sans-serif'],
        en: ['"Plus Jakarta Sans"', '"Plus Jakarta Fallback"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 1px 2px rgb(20 21 23 / 0.04), 0 8px 24px -12px rgb(20 21 23 / 0.10)',
        'editorial-lg': '0 16px 44px -16px rgb(20 21 23 / 0.20)',
        'dock': '0 8px 32px -10px rgb(20 21 23 / 0.14), 0 1px 2px rgb(20 21 23 / 0.06)',
      },
    },
  },
  plugins: [],
};
