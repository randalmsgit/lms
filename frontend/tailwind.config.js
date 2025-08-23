


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Si pages/ est dans src/
    "../pages/**/*.{js,jsx,ts,tsx}", // Si pages/ est à la racine du frontend
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
}