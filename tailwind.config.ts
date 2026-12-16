import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B2A66", 900: "#071A42", 800: "#0B2A66", 700: "#123A8A", 50: "#EEF3FC" },
        brand: { DEFAULT: "#1F6FEB", 600: "#1A5FD0", 50: "#EAF2FE" },
        teal: { DEFAULT: "#14A9B8", 600: "#0E8D9A", 50: "#E6F7F9" },
        amber: { brand: "#F7931E" },
        ink: "#0F172A",
      },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 1px 2px rgba(11,42,102,.06), 0 8px 24px rgba(11,42,102,.08)" },
    },
  },
  plugins: [],
};
export default config;
