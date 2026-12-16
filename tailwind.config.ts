import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

/**
 * Tailwind on simpl.pro is ADDITIVE, not a rebuild.
 *
 * The site is built with inline styles + CSS variables in globals.css. Tailwind
 * is here so we can drop in shadcn / 21st.dev components and use utilities on new
 * work, without touching the existing pages.
 *
 * preflight is OFF on purpose. Tailwind's preflight is a global CSS reset that
 * would strip the browser defaults and inline styling the current pages rely on.
 * With it off, Tailwind adds only the utilities we actually use, so nothing that
 * already renders changes.
 *
 * Colors point at the existing CSS variables, so the brand has ONE source of
 * truth (globals.css). Change a value there and both inline styles and Tailwind
 * utilities move together.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  corePlugins: {
    preflight: false,
  },
  theme: {
    // The three-size type scale (Kopp pass, 2026-12-15). Every Tailwind text
    // size resolves to one of the three CSS variables in globals.css, so a
    // pasted component cannot bring a fourth size onto the site.
    fontSize: {
      xs: "var(--fs-1)", sm: "var(--fs-1)", base: "var(--fs-1)", lg: "var(--fs-1)",
      xl: "var(--fs-2)", "2xl": "var(--fs-2)", "3xl": "var(--fs-2)", "4xl": "var(--fs-2)",
      "5xl": "var(--fs-3)", "6xl": "var(--fs-3)", "7xl": "var(--fs-3)", "8xl": "var(--fs-3)", "9xl": "var(--fs-3)",
    },
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-soft": "var(--bg-soft)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        rule: "var(--rule)",
        "rule-strong": "var(--rule-strong)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        "accent-ink": "var(--accent-ink)",
        pulse: "var(--pulse)",
        warn: "#E0A852",
        danger: "#E05252",
        // shadcn/21st token aliases, mapped to the brand so pasted components
        // come out on-theme instead of default slate.
        background: "var(--bg)",
        foreground: "var(--fg)",
        "muted-foreground": "var(--muted)",
        primary: "var(--accent)",
        "primary-foreground": "var(--accent-ink)",
        secondary: "var(--bg-soft)",
        "secondary-foreground": "var(--fg)",
        border: "var(--rule)",
        input: "var(--rule-strong)",
        ring: "var(--accent)",
        card: "var(--bg-soft)",
        "card-foreground": "var(--fg)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "3px",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        rippling: {
          "0%": { opacity: "1" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // 600ms matches the ripple cleanup timeout so it never cuts off mid-play.
        rippling: "rippling 600ms ease-out",
      },
    },
  },
  plugins: [tailwindAnimate],
};

export default config;
