/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "var(--og-primary, #FF4D0A)",
          orangeHover: "var(--og-accent, #E84305)",
          black: "var(--og-heading, #111111)",
          gray: "var(--og-paragraph, #666666)",
          lightGray: "#8E8E93",
          bgSoft: "var(--og-bg, #FAFAF8)",
          border: "var(--og-border, #EAEAEA)",
          cardBorder: "var(--og-border, #F0F0F0)",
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
