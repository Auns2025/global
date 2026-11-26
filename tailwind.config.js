/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF4D0A",
          orangeHover: "#E84305",
          black: "#111111",
          gray: "#666666",
          lightGray: "#8E8E93",
          bgSoft: "#FAFAF8",
          border: "#EAEAEA",
          cardBorder: "#F0F0F0",
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Playfair Display"', 'cursive', 'Georgia', 'serif'],
        editorial: ['"Playfair Display"', '"Bodoni Moda"', 'Georgia', 'serif'],
        bodoni: ['"Bodoni Moda"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'consultation': '0 20px 45px -10px rgba(0, 0, 0, 0.08), 0 10px 20px -5px rgba(0, 0, 0, 0.04)',
        'btn': '0 4px 14px 0 rgba(255, 77, 10, 0.35)',
        'btn-hover': '0 6px 20px 0 rgba(255, 77, 10, 0.45)',
      }
    },
  },
  plugins: [],
}
