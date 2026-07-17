/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F2",
        charcoal: "#1E1E1E",
        forest: {
          DEFAULT: "#2C3E2D",
          dark: "#22301F",
          light: "#3C5340",
        },
        terracotta: "#C1663A",
        stone: {
          DEFAULT: "#6B6559",
          light: "#9A9384",
        },
        line: "#E7E0D4",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      spacing: {
        // 8px grid extensions
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(30,30,30,0.06)",
        lift: "0 12px 32px -12px rgba(30,30,30,0.18)",
      },
      borderRadius: {
        lg: "0.625rem",
      },
      maxWidth: {
        content: "80rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};
