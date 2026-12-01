import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#15191f", paper: "#f7f8f6", blue: "#3157d5" } } },
  plugins: []
};
export default config;
