import type { Config } from "tailwindcss";

/**
 * Design tokens are defined as CSS custom properties in app/globals.css.
 * They are exposed here so Tailwind utilities (if added later) stay on-system.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "ocean-navy": "var(--ocean-navy)",
        "ocean-deep": "var(--ocean-deep)",
        "ocean-sky": "var(--ocean-sky)",
        "ocean-ice": "var(--ocean-ice)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink-2)",
        paper: "var(--bg)",
        "paper-alt": "var(--bg-alt)",
        rule: "var(--rule)",
        accent: "var(--accent)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
