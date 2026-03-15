import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00D9FF",
        unfocused: "#9CA3AF",
        tertiary: "#1F2937",
        deepTeal: "#0A4847",
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
        display: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
      animation: {
        scroll: "scroll 40s linear infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(90deg, rgb(255, 153, 51) 0%, rgb(255, 255, 255) 30%, rgb(142, 197, 252) 50%, rgb(255, 255, 255) 70%, rgb(19, 136, 8) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
