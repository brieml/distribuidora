/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0066CC",
          dark: "#004999",
          light: "#3388DD",
        },
        accent: {
          DEFAULT: "#FF6B00",
          light: "#FF8C33",
        },
        surface: "#F5F7FA",
      },
      fontFamily: {
        sans: ["'Nunito'", "sans-serif"],
        display: ["'Poppins'", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.08)",
        nav: "0 -2px 16px rgba(0,0,0,0.10)",
      },
    },
  },
  plugins: [],
};
