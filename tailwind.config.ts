import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A1222",
        navy: { DEFAULT: "#061326", 2: "#0B1F3F", 3: "#122C57" },
        blue: { DEFAULT: "#245BDB", bright: "#3D7BFF", sky: "#A9C6FF", mist: "#EAF1FF", deep: "#1A44B8" },
        red: { DEFAULT: "#E5484D", coral: "#FF7A7F", blush: "#FFEAEB", deep: "#B92F35" },
        paper: "#F7F8FB",
        cream: "#ECE7DF",
        line: "#E5E9F0",
        muted: "#5B6478",
        soft: "#334155",
      },
      fontFamily: {
        // FA Schibsted Grotesk everywhere. `font-mono` is an alias so metadata labels share the family.
        sans: ['"FA Schibsted Grotesk"', '"FA Schibsted Fallback"', '"FA Schibsted Fallback Android"', "system-ui", "sans-serif"],
        mono: ['"FA Schibsted Grotesk"', '"FA Schibsted Fallback"', '"FA Schibsted Fallback Android"', "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1200px" },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        card: "0 1px 2px rgba(6,19,38,0.05), 0 24px 60px -32px rgba(6,19,38,0.28)",
        lift: "0 2px 6px rgba(6,19,38,0.06), 0 40px 90px -40px rgba(6,19,38,0.45)",
        glow: "0 18px 40px -16px rgba(36,91,219,0.65)",
        redglow: "0 18px 40px -16px rgba(229,72,77,0.6)",
      },
    },
  },
  plugins: [],
};

export default config;
