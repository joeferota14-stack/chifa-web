/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rojo:        '#C0392B',
        'rojo-dark': '#922B21',
        negro:       '#1A1A2E',
        dorado:      '#D4A017',
        crema:       '#FDF6E3',
        grafito:     '#333333',
        gris:        '#6B7280',
      },
    },
  },
  plugins: [],
}
