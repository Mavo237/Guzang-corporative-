/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        guzang: { green: "#14532D", gold: "#FACC15" }
      }
    }
  },
  plugins: [],
}
