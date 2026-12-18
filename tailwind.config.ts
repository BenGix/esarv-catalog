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
        sans: ["var(--font-vazirmatn)", "Tahoma", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#090d16",
          900: "#0d1320",
          800: "#0b1220",
          DEFAULT: "#090d16",
        },
        leaf: {
          DEFAULT: "#a6dc76",
          dim: "#7bb85a",
          soft: "#e8f3e7",
        },
        panel: {
          DEFAULT: "#111827",
          2: "#0b1220",
        },
      },
      boxShadow: {
        glass: "0 22px 45px rgba(0, 0, 0, 0.45)",
        leaf: "0 8px 20px rgba(166, 220, 118, 0.25)",
      },
    },
  },
  plugins: [],
} satisfies Config;
