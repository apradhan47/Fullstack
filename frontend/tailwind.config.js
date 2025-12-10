/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#1e293b",
        accent: "#7c3aed",
        dark: "#020617",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.25)",
      },
    },
  },
  plugins: [],
};
