/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tosunga: {
          green: "#059669",      // Vert principal (Emerald 600 - action, espoir)
          greenDark: "#047857",  // Vert au survol (Emerald 700)
          greenLight: "#ECFDF5", // Vert très clair (Emerald 50 - fonds doux, badges)
          black: "#0A0A0A",      // Noir profond (textes principaux, boutons secondaires, footer)
          grayDark: "#262626",   // Gris anthracite (sous-titres)
          white: "#FFFFFF",      // Blanc pur (fond principal, cartes)
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
      },
      // ... vos couleurs existantes (tosunga-black, tosunga-green, etc.)
    },
  },

  plugins: [],
};
