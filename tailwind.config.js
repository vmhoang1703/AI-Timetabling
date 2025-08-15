/** @type {import('tailwindcss').Config} */
const generated = require("./src/design_tokens/configs/tailwind.generated.js");
const animate = require("tailwindcss-animate");

module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      ...generated.theme.extend,
    },
  },
  plugins: [animate],
};
