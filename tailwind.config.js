// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        iceBlue: "#EBF1F7",
        steelBlue: "#2B5F9E",
        ctaGreen: "#10B981",
        ctaGreenDark: "#059669",
        slateDark: "#334155",
        slateMuted: "#64748B",
      },
    },
  },
  darkMode: "class", // optional, can be toggled later
  plugins: [],
};
