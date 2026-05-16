import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-bebas)", "serif"],
        body: ["var(--font-outfit)", "sans-serif"],
      },
      colors: {
        accent: "#F97316",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "xp-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(249,115,22,0)" },
          "50%": { boxShadow: "0 0 12px 2px rgba(249,115,22,0.4)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.3s ease-out forwards",
        "xp-pulse": "xp-pulse 1.5s ease-in-out",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
