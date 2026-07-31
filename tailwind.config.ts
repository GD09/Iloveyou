import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF4D8D",
        secondary: "#FF7EB3",
        accent: "#6A1B9A",
        romanticBg: "#FFF8FC",
        romanticText: "#222222",
      },
    },
  },
  plugins: [],
};

export default config;
