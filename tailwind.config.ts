import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "DM Sans", "sans-serif"],
        "instrument-serif": [
          "var(--font-instrument-serif)",
          "Instrument Serif",
          "serif",
        ],
        "dm-sans": ["var(--font-dm-sans)", "DM Sans", "sans-serif"],
      },
      colors: {
        primary: "#0C1357",
        secondary: "#1C76B5",
        tertiary: "#3AA1CE",
        lightPrimary: "#F1F5FF",
        textColor: "#808080",
        textSecondary: "#363636",
        headingColor: "#333539",
        white: "#ffffff",
        lightGray: "#E6E6E6",
        black: "#101014",
        projectBg: "#373745",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
} satisfies Config;
