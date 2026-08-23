/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // "Field Notes" editorial palette — a botanical-archive feel
        // rather than the generic warm-cream/terracotta AI default.
        paper: "#EFF1E9",   // page background, pale sage-white
        ink: "#26302A",     // primary text, deep green-black
        "ink-soft": "#5B6660", // secondary text
        moss: "#3F5344",    // primary brand color (buttons, links)
        "moss-dark": "#2E3E33",
        brick: "#8C3B32",   // accent — errors / destructive actions
        ochre: "#C9A227",   // accent — highlights, badges
        card: "#F8F7F0",    // card surface, slightly lighter than paper
        line: "#D8D9CC",    // hairline borders
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(38, 48, 42, 0.06), 0 1px 1px rgba(38, 48, 42, 0.08)",
      },
    },
  },
  plugins: [],
};
