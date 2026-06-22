/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        primaryDark: "#4338ca",
        primaryLight: "#818cf8",
        accent: "#f43f5e",
        surface: {
          light: "#ffffff",
          dark: "#13131a",
        },
        muted: {
          light: "#f8f9fc",
          dark: "#1c1c26",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Roboto", "sans-serif"],
        display: ["Poppins", "Inter", "sans-serif"],
      },
      boxShadow: {
        premium: "0 8px 30px rgba(99, 102, 241, 0.12)",
        "premium-lg": "0 20px 60px rgba(15, 15, 35, 0.15)",
        glass: "0 8px 32px rgba(31, 38, 135, 0.15)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
      animation: {
        gradient: "gradientShift 8s ease infinite",
        float: "float 6s ease-in-out infinite",
      },
      backgroundSize: {
        "300%": "300% 300%",
      },
    },
  },
  plugins: [],
};
