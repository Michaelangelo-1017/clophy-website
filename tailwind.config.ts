import type { Config } from "tailwindcss";

/**
 * The live pages are styled in app/globals.css. These theme values are only
 * here for the Google reviews component, which is kept but not rendered.
 */
const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFFFF",
        navy: "#141416",
        amber: "#B8801C",
        border: "#E4E4E7",
      },
      fontFamily: {
        tight: ['"Helvetica Neue"', "Helvetica", "Arial", "sans-serif"],
      },
      letterSpacing: { label: "0.18em" },
      boxShadow: {
        card: "0 10px 40px -12px rgba(17, 17, 17, 0.18)",
        "card-lg": "0 24px 60px -18px rgba(17, 17, 17, 0.25)",
      },
    },
  },
};
export default config;
