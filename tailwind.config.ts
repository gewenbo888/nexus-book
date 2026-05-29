import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // deep-ink night — the page after sunset
        void: {
          950: "#070b14",
          900: "#0c1322",
          800: "#131b30",
          700: "#1c2542",
          600: "#262f55",
          500: "#303a66",
        },
        // vital — SCHOLARLY AMBER / GOLD: the lit page, the book itself (PRIMARY)
        vital: {
          600: "#c69a3a",
          500: "#e8c466",
          400: "#f3d77c",
          300: "#fae4a3",
        },
        // pulse — CRIMSON / ALARM: the alignment risk, the silicon curtain
        pulse: {
          600: "#d83a55",
          500: "#ff6b8a",
          400: "#ff89a4",
          300: "#ffb3c4",
        },
        // neuro — quiet violet: philosophy, intersubjective reality
        neuro: {
          600: "#6f5dde",
          500: "#9986ff",
          400: "#b3a4ff",
          300: "#d0c5ff",
        },
        // clinical — silicon blue: data, the algorithm, the computer
        clinical: {
          600: "#1ea4d4",
          500: "#5ddcff",
          400: "#88e6ff",
          300: "#b6f0ff",
        },
        // bio — institutional jade: science, self-correction, growing things
        bio: {
          600: "#1eb47e",
          500: "#34dba8",
          400: "#5ee5be",
          300: "#8aedd1",
        },
        // ghost — warm aged paper
        ghost: {
          50: "#f6efde",
          100: "#ede2c8",
          200: "#cfc2a5",
          300: "#a8997a",
          500: "#776c54",
          700: "#3a3528",
        },
      },
      fontFamily: {
        // display — literary, serif, scholarly book gravitas
        display: ['"Cormorant Garamond"', '"Cormorant"', "ui-serif", "Georgia", "serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        biocard: "inset 0 1px 0 rgba(243,215,124,0.08), 0 24px 60px -28px rgba(0,0,0,0.94)",
        glow: "0 0 40px -8px rgba(232,196,102,0.55)",
        glowclinical: "0 0 36px -8px rgba(93,220,255,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
