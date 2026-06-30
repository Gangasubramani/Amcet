/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 👈 Enables class-based dark mode

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ✅ correct path
  ],

  theme: {
    extend: {},
  },

  plugins: [],
};