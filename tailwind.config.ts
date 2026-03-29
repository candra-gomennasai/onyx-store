import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        onyx: {
          title: "hsl(30, 15%, 10%)",
          text: "hsl(30, 15%, 25%)",
          first: "hsl(30, 15%, 20%)",
          firstLight: "hsl(30, 15%, 45%)",
          body: "hsl(30, 20%, 98%)",
        },
      },
      fontFamily: {
        title: ["'Cormorant Garamond'", "serif"],
        body: ["'Outfit'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
