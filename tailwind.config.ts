import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 40px -24px rgba(15, 23, 42, 0.3)",
        card: "0 20px 60px -30px rgba(15, 23, 42, 0.28)",
      },
    },
  },
  plugins: [],
} satisfies Config;
