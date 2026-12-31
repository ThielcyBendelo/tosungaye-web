/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Textes un peu plus grands que la base de Tailwind, pour la lecture sur téléphone.
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.15rem' }],
        sm: ['0.9375rem', { lineHeight: '1.4rem' }],
        base: ['1.0625rem', { lineHeight: '1.6rem' }],
      },
      colors: {
        // Vert foncé : lisible en plein soleil, sur blanc comme sous du texte blanc.
        emerald: { 600: '#047857', 700: '#065f46' },
        // Couleurs pilotées par le thème (voir index.css).
        surface: 'rgb(var(--surface) / <alpha-value>)',
        neutral: Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => [n, `rgb(var(--n-${n}) / <alpha-value>)`])),
        tosunga: {
          green: '#059669',      // Vert principal (espoir, solidarité)
          greenDark: '#047857',  // Vert au survol
          greenLight: '#ECFDF5', // Vert très clair (fonds doux, badges)
          black: '#0A0A0A',      // Noir profond (en-tête, textes, footer)
          grayDark: '#262626',   // Gris anthracite
          white: '#FFFFFF',      // Blanc pur
        },
        'dark-100': '#1a1a1a',
        'dark-200': 'var(--color-dark-200)',
        'dark-300': 'var(--color-dark-300)',
        'dark-400': 'var(--color-dark-400)',
      },
      fontFamily: {
        sans: ['Inter', 'Saira', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        antonio: ['Antonio', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgb(0 0 0 / 0.05), 0 1px 3px 1px rgb(0 0 0 / 0.05)',
        elevated: '0 6px 10px -2px rgb(0 0 0 / 0.25), 0 3px 6px -2px rgb(0 0 0 / 0.2)',
        bold: '0 12px 20px -6px rgb(0 0 0 / 0.35), 0 6px 12px -4px rgb(0 0 0 / 0.3)',
        inner: 'inset 0 1px 2px 0 rgb(255 255 255 / 0.04)',
      },
    },
  },
  plugins: [],
};
