import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#15202B",
        gold: "#F6C244",
        palm: "#12805C",
        volta: "#2364AA",
        clay: "#D4583B"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(21, 32, 43, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
