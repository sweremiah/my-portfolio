import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // display: ["'Playfair Display'", "Georgia", "serif"],
        display: ["'Bricolage Grotesque'", "sans-serif"],
        body: ["'Outfit'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        "2xl": ["32px", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        "xl": ["24px", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        "lg": ["18px", { lineHeight: "1.4" }],
        "base": ["16px", { lineHeight: "1.5" }],
        "sm": ["14px", { lineHeight: "1.5" }],
        "xs": ["12px", { lineHeight: "1.5" }],
        "caption": ["11px", { lineHeight: "1.4" }],
      },
      colors: {
        stone: { 950: "#0c0a09" },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "pulse-slow": "pulseSlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "blob": "blob 7s infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".5" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        }
      },
    },
  },
  plugins: [],
};
export default config;
