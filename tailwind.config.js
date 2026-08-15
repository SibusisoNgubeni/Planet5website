/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#15130F",
        ink2: "#1E1B15",
        paper: "#F4EFE4",
        paper2: "#EAE2D2",
        brass: "#AC7C4A",
        brassLight: "#D3B587",
        walnut: "#4A2E1E",
        sage: "#4B5B50",
        sageLight: "#7C9086",
        line: "rgba(21,19,15,0.12)",
        lineDark: "rgba(244,239,228,0.14)",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
