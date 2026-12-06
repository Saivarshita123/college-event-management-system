import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#07111f", cyan: "#5ee7ff", panel: "#0d1c2d" } } },
  plugins: []
} satisfies Config;
