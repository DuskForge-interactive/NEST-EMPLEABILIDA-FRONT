/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9e8ff",
          200: "#b3ceff",
          300: "#84abff",
          400: "#4c7fff",
          500: "#1a56ff",
          600: "#103fd6",
          700: "#0f34a8",
          800: "#122c7c",
          900: "#122863"
        }
      },
      boxShadow: {
        "soft-glow": "0 10px 40px rgba(26, 86, 255, 0.2)"
      }
    }
  },
  plugins: []
};
