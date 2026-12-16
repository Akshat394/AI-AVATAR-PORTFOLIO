/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0A",
        surface: "#121212",
        "surface-elevated": "#1A1A1A",
        ink: "#EAEAE6",
        muted: "#7A7A76",
        accent: "#FF4500",
        "accent-warm": "#FF4500",
        "accent-cyan": "#EAEAE6",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ['"Inter"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
