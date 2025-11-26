/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // Enable dark mode via class
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Scan all JS/TS/React files in src
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
