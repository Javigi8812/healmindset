import type { Config } from "tailwindcss";

// Reusamos el preset del Healmind design system (mapea tokens HSL a utilidades).
// eslint-disable-next-line @typescript-eslint/no-var-requires
const dsPreset = require("../design-system/tailwind.preset.cjs");

const config: Config = {
  presets: [dsPreset],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
