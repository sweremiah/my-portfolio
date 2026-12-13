import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans-body)", "system-ui", "sans-serif"],
        serif: ["var(--font-display-serif)", "Georgia", "serif"],
        name: ["var(--font-name-script)", "cursive"],
        display: ["var(--font-sans-body)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-mono-code)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      colors: {
        canvas: "var(--folio-canvas)",
        paper: "var(--folio-paper)",
        surface: "var(--folio-surface)",
        soft: "var(--folio-soft)",
        "surface-subtle": "var(--surface-subtle)",
        "surface-hover": "var(--surface-hover)",
        ink: "var(--folio-ink)",
        "ink-secondary": "var(--ink-secondary)",
        muted: "var(--folio-muted)",
        line: "var(--folio-line)",
        "line-strong": "var(--border-strong)",
        accent: "var(--folio-accent)",
        clay: "var(--folio-clay)",
        status: "var(--folio-status)",
      },
      animation: {
        "fade-up": "fadeUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 0.3s ease forwards",
        "panel-open": "panelOpen 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        "panel-close": "panelClose 180ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        panelOpen: {
          from: { height: "0", opacity: "0" },
          to: { height: "var(--radix-accordion-content-height)", opacity: "1" },
        },
        panelClose: {
          from: { height: "var(--radix-accordion-content-height)", opacity: "1" },
          to: { height: "0", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
