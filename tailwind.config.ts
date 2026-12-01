import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0b1210",
        pine: "#142620",
        "pine-light": "#1e3830",
        burgundy: "#5e1826",
        "burgundy-bright": "#842235",
        gold: "#d9b06c",
        "gold-light": "#f2d8a7",
        "gold-deep": "#a67c37",
        parchment: "#faf3e6",
        "parchment-deep": "#efe2cb",
        ink: "#2b1d19",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        hand: ["var(--font-caveat)", "cursive"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        candle: "0 0 60px -15px rgba(217, 176, 108, 0.35)",
        "envelope-glow": "0 14px 40px -12px rgba(217, 176, 108, 0.28)",
        "wax-seal": "0 6px 14px rgba(10, 8, 8, 0.55), inset 0 2px 4px rgba(255, 255, 255, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
