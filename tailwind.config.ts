import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--portfolio-background)",
        surface: {
          DEFAULT: "var(--portfolio-surface)",
          subtle: "var(--portfolio-tint)",
          border: "var(--portfolio-border)",
        },
        foreground: {
          DEFAULT: "var(--portfolio-text)",
          muted: "var(--portfolio-muted)",
        },
        accent: {
          DEFAULT: "var(--portfolio-primary)",
          hover: "var(--portfolio-primary-hover)",
          ink: "var(--portfolio-on-primary)",
          secondary: "var(--portfolio-secondary)",
        },
        error: "var(--portfolio-error)",
        focus: "var(--portfolio-focus)",
      },
      fontFamily: {
        sans: ["var(--portfolio-body)"],
        display: ["var(--portfolio-display)"],
        mono: ["ui-monospace", "Consolas", "monospace"],
      },
      animation: {
        "marquee-slow": "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2.5s ease-in-out infinite alternate",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        glow: {
          "0%": { opacity: "0.4", filter: "blur(20px)" },
          "100%": { opacity: "0.8", filter: "blur(32px)" },
        },
      },
      backgroundImage: {
        "grid-pattern": "radial-gradient(circle, var(--portfolio-border) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
