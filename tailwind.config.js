/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      // Inter as the default sans-serif — matches what we load from Google Fonts
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        solar: {
          amber:  "#f59e0b",
          blue:   "#3b82f6",
          purple: "#8b5cf6",
        },
      },
      // Smooth animation for section reveals
      transitionTimingFunction: {
        premium: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
    },
  },
  plugins: [],
};
