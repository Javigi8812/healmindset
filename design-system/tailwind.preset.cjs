/**
 * Healmind — Tailwind preset
 * Mapea los tokens CSS a utilidades de Tailwind.
 *
 * Uso en tailwind.config.js del consumidor:
 *   module.exports = { presets: [require("./design-system/tailwind.preset.cjs")] }
 */

/** hsl(var(--token)) helper que respeta opacidad de Tailwind */
const hsl = (token) => `hsl(var(--${token}) / <alpha-value>)`;

/** genera una escala 50..900 para un brand */
const brandScale = (name) =>
  [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].reduce((acc, step) => {
    acc[step] = hsl(`brand-${name}-${step}`);
    return acc;
  }, {});

const neutralScale = {
  0:   hsl("neutral-0"),
  50:  hsl("neutral-50"),
  100: hsl("neutral-100"),
  200: hsl("neutral-200"),
  300: hsl("neutral-300"),
  400: hsl("neutral-400"),
  500: hsl("neutral-500"),
  600: hsl("neutral-600"),
  700: hsl("neutral-700"),
  800: hsl("neutral-800"),
  900: hsl("neutral-900"),
  950: hsl("neutral-950"),
};

module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        background: hsl("background"),
        foreground: hsl("foreground"),

        card:    { DEFAULT: hsl("card"),    foreground: hsl("card-foreground") },
        popover: { DEFAULT: hsl("popover"), foreground: hsl("popover-foreground") },

        primary:     { DEFAULT: hsl("primary"),     foreground: hsl("primary-foreground") },
        secondary:   { DEFAULT: hsl("secondary"),   foreground: hsl("secondary-foreground") },
        muted:       { DEFAULT: hsl("muted"),       foreground: hsl("muted-foreground") },
        accent:      { DEFAULT: hsl("accent"),      foreground: hsl("accent-foreground") },
        destructive: { DEFAULT: hsl("destructive"), foreground: hsl("destructive-foreground") },

        border: hsl("border"),
        input:  hsl("input"),
        ring:   hsl("ring"),

        neutral: neutralScale,
        "brand-green":  brandScale("green"),
        "brand-violet": brandScale("violet"),
        "brand-pink":   brandScale("pink"),
        "brand-yellow": brandScale("yellow"),

        sidebar: {
          DEFAULT:    hsl("sidebar-background"),
          foreground: hsl("sidebar-foreground"),
          primary:    hsl("sidebar-primary"),
          "primary-foreground": hsl("sidebar-primary-foreground"),
          accent:     hsl("sidebar-accent"),
          "accent-foreground":  hsl("sidebar-accent-foreground"),
          border:     hsl("sidebar-border"),
          ring:       hsl("sidebar-ring"),
        },
      },

      fontFamily: {
        sans: ['"Baloo 2"', "Arial", "Helvetica", "sans-serif"],
        mono: [
          "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas",
          '"Liberation Mono"', '"Courier New"', "monospace",
        ],
      },

      borderRadius: {
        lg:  "var(--radius)",
        md:  "calc(var(--radius) - 2px)",
        sm:  "calc(var(--radius) - 4px)",
        xl:  "1rem",
        "2xl": "1.5rem",
      },

      boxShadow: {
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        focus: "var(--shadow-focus)",
      },

      backgroundImage: {
        "gradient-hero":   "var(--gradient-hero)",
        "gradient-hero-v": "var(--gradient-hero-v)",
        "gradient-text":   "var(--gradient-text)",
        "gradient-logo":   "var(--gradient-logo)",
      },

      transitionTimingFunction: {
        out:    "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      },

      keyframes: {
        "fade-in": {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "accordion-down": {
          "0%":   { height: "0" },
          "100%": { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          "0%":   { height: "var(--radix-accordion-content-height)" },
          "100%": { height: "0" },
        },
      },
      animation: {
        "fade-in":        "fade-in 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
      },
    },
  },
};
