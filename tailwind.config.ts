import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101725",
        brand: { DEFAULT: "#1054f3", hover: "#0c45cc" },
        accent: "#2b8cff",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        ui: ["var(--font-jakarta)", "sans-serif"],
        display: ["var(--font-raleway)", "sans-serif"],
      },
    },
  },
}

export default config
