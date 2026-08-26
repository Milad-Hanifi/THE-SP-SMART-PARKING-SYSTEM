/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#C1121F",
          50: "#FDECEE",
          100: "#FAD1D5",
          200: "#F5A3A9",
          300: "#EE6B74",
          400: "#E33843",
          500: "#C1121F",
          600: "#9C0E19",
          700: "#760B13",
          800: "#50070D",
          900: "#2E0408"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"]
      },
      boxShadow: {
        soft: "0 12px 32px rgba(0, 0, 0, 0.06)",
        card: "0 10px 30px rgba(0, 0, 0, 0.05)"
      }
    }
  },
  plugins: []
}