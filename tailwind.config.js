/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#4A90E2", // Soft Trust Blue
          light: "#EBF3FF",
          dark: "#357ABD",
        },
        secondary: {
          DEFAULT: "#FFD25A", // Warm Sunny Yellow
          light: "#FFF9E6",
        },
        background: "#F8FAFC",
        surface: "#FFFFFF",
        text: {
          primary: "#1E293B",
          secondary: "#64748B",
          muted: "#94A3B8",
        },
      },
      fontFamily: {
        sans: ["Pretendard", "System"],
      },
    },
  },
  plugins: [],
};
