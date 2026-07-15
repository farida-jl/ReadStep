import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#25314A",
        cream: "#FFF9EE",
        coral: {
          50: "#FFF4F1",
          100: "#FFE5DE",
          400: "#F47F6B",
          500: "#E96753",
          700: "#A83B2D"
        },
        sky: {
          50: "#F1FAFF",
          100: "#DDF3FF",
          400: "#5ABBE7",
          600: "#217FA9",
          700: "#176180"
        },
        mint: {
          50: "#F1FCF7",
          100: "#D9F6E8",
          400: "#64CAA0",
          600: "#288365",
          700: "#1D634D"
        },
        sunshine: {
          100: "#FFF1B9",
          300: "#FFD86A",
          500: "#C88300"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(45, 57, 85, 0.10)",
        button: "0 5px 0 rgba(37, 49, 74, 0.13)"
      },
      keyframes: {
        popIn: {
          "0%": { opacity: "0", transform: "scale(.8) translateY(8px)" },
          "70%": { transform: "scale(1.05) translateY(0)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" }
        },
        gentleBounce: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "40%": { transform: "translateY(-7px) rotate(-2deg)" },
          "70%": { transform: "translateY(-2px) rotate(1deg)" }
        }
      },
      animation: {
        "pop-in": "popIn .35s ease-out both",
        "gentle-bounce": "gentleBounce .65s ease-out"
      }
    }
  },
  plugins: []
};

export default config;
