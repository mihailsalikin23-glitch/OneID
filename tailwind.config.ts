import type { Config } from "tailwindcss";

/**
 * OneID Design Tokens
 * -----------------------------------------------------------------------
 * Every color, radius, shadow and animation used across the product is
 * defined here. Components should never hardcode raw hex values — they
 * pull from this token system so the design stays consistent as the
 * product grows.
 */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        surface: "#111216",
        card: "#17181D",
        primary: {
          DEFAULT: "#2D8CFF",
          hover: "#49A2FF",
        },
        success: "#00D17D",
        danger: "#FF5A5F",
        warning: "#FFB547",
        text: {
          DEFAULT: "#FFFFFF",
          secondary: "#8A9099",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.06)",
          strong: "rgba(255,255,255,0.12)",
        },
      },
      fontFamily: {
        display: ["Manrope", "Inter", "sans-serif"],
        sans: ["Inter", "Manrope", "sans-serif"],
      },
      borderRadius: {
        sm: "12px",
        md: "16px",
        lg: "20px",
        xl: "28px",
        "2xl": "36px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(45,140,255,0.15), 0 8px 30px -8px rgba(45,140,255,0.35)",
        "glow-lg": "0 0 0 1px rgba(45,140,255,0.2), 0 20px 60px -12px rgba(45,140,255,0.45)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.6)",
        danger: "0 8px 30px -8px rgba(255,90,95,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        "aurora-drift": {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1)" },
          "33%": { transform: "translate(4%, -6%) scale(1.08)" },
          "66%": { transform: "translate(-5%, 4%) scale(0.96)" },
        },
        "aurora-drift-slow": {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1.05)" },
          "50%": { transform: "translate(-6%, 5%) scale(0.95)" },
        },
        "particle-float": {
          "0%": { transform: "translateY(0px) translateX(0px)", opacity: "0" },
          "10%": { opacity: "0.6" },
          "90%": { opacity: "0.6" },
          "100%": { transform: "translateY(-120px) translateX(20px)", opacity: "0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.6" },
          "70%": { transform: "scale(1.3)", opacity: "0" },
          "100%": { transform: "scale(1.3)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
      },
      animation: {
        "aurora-drift": "aurora-drift 42s ease-in-out infinite",
        "aurora-drift-slow": "aurora-drift-slow 58s ease-in-out infinite",
        "particle-float": "particle-float linear infinite",
        "pulse-ring": "pulse-ring 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "fade-in-up": "fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
      transitionTimingFunction: {
        expensive: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
