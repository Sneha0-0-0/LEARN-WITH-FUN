/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brown: {
          light: "#d2b48c",
          DEFAULT: "#8b4513",
          dark: "#5a2d0c",
        },
      },
    },
  },
  plugins: [],
};
