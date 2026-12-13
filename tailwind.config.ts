import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#0b1c34", navy: "#0b1c34", cyan: "#19bde2", blue: "#1d5fd0", page: "#f3f7fb", panel: "#122a49" } } },
  plugins: []
} satisfies Config;
