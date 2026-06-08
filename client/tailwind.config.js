/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18212f",
        steel: "#5d6b7a",
        mint: "#24b47e",
        coral: "#ef6f5e",
        amber: "#f0b429"
      }
    }
  },
  plugins: []
};
