/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./app.js"],
  theme: {
    extend: {},
  },
  daisyui: {
    themes: [
      {
        light: {
          ...require("daisyui/src/theming/themes")["light"],
          primary: "#2563eb",
          "primary-content": "#ffffff",
          secondary: "#0ea5e9",
          accent: "#14b8a6",
          neutral: "#1f2937",
          "base-100": "#ffffff",
          "base-200": "#f5f7fb",
          "base-300": "#e6eaf2",
          "base-content": "#0f172a",
          info: "#0ea5e9",
          success: "#16a34a",
          warning: "#f59e0b",
          error: "#ef4444",
        },
      },
    ],
  },
  plugins: [require("daisyui")],
};

