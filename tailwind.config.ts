import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0a0510",
        nebula: {
          deep: "#170a24",
          mid: "#3a1140",
          bright: "#7d1f6e",
        },
        blush: {
          50: "#fff0f6",
          200: "#f9b8d8",
          400: "#f472b6",
          500: "#ec4899",
          600: "#d6266f",
        },
        amethyst: "#8b5cf6",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        script: ["var(--font-script)", "cursive"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "nebula-radial":
          "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(125,31,110,0.35), transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(139,92,246,0.18), transparent 60%), radial-gradient(ellipse 60% 50% at 10% 90%, rgba(236,72,153,0.15), transparent 60%)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        drift: {
          "0%": { transform: "translate(0,0) rotate(0deg)" },
          "100%": { transform: "translate(-12px, 18px) rotate(15deg)" },
        },
      },
      animation: {
        twinkle: "twinkle 3.2s ease-in-out infinite",
        drift: "drift 6s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
export default config;
