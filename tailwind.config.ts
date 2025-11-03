import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#f5f5f5",
        ink: "#101010",
        accent: {
          from: "#ff6b6b",
          via: "#ff9f43",
          to: "#7c5cff"
        }
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        card: "0 20px 40px rgba(16, 16, 16, 0.08)"
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #ff6b6b 0%, #ff9f43 50%, #7c5cff 100%)"
      }
    }
  },
  plugins: []
};

export default config;
