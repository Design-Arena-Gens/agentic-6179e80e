import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./styles/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff5f7",
          100: "#fee2eb",
          200: "#fcc1d3",
          300: "#f99fb8",
          400: "#f26f95",
          500: "#e94a78",
          600: "#d72c60",
          700: "#b51f4f",
          800: "#941d45",
          900: "#7a1c3e"
        }
      }
    }
  },
  plugins: []
};

export default config;
