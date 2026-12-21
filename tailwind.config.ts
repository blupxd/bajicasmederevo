import type { Config } from "tailwindcss";

// Every colour on the site is a token here (no Tailwind palette: the theme replaces it).
// Source of truth: the logo (public/assets/logo.svg, from app/Bajica_logo_07.pdf).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      // brand green, derived from the logo green #8FBA2E, one hue throughout
      green: {
        50: "#EFF7E5",
        100: "#E0EECB",
        200: "#C6DF9E",
        300: "#AACD6C",
        500: "#8FBA2E", // the logo green: primary buttons, marks, nav lines
        550: "#80A62C", // the primary button's hover (charcoal on it 5.8:1)
        600: "#6D8D2B",
        700: "#546E1D", // links and small green text on warm white (5.2:1)
      },
      // neutrals, from the logo's charcoal and grey
      charcoal: {
        DEFAULT: "#292B2C", // logo charcoal: ink, the footer
        700: "#353738",
        600: "#444648", // logo grey
        950: "#1E2021",
      },
      stone: {
        50: "#F4F3EE", // warm white: the main ground
        100: "#E9E8E1", // surface: form panel, image grounds, cards
        300: "#A0A19E", // muted text on charcoal
        500: "#646565", // muted text on warm white (5.3:1)
      },
    },
    // the client: no rounded corners, no shadows
    borderRadius: { none: "0" },
    boxShadow: { none: "none" },
    fontFamily: {
      sans: ["var(--font-schibsted)", "system-ui", "sans-serif"],
      // the headlines of the client's Instagram posts: a high-contrast serif, set semibold
      serif: ["var(--font-serif)", "Georgia", "serif"],
    },
    extend: {
      fontSize: {
        label: ["14px", { lineHeight: "1.4" }],
        small: ["15px", { lineHeight: "1.5" }],
        body: ["17px", { lineHeight: "1.6" }],
        lead: ["var(--t-lead)", { lineHeight: "1.5" }],
        card: ["var(--t-card)", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        h3: ["var(--t-h3)", { lineHeight: "1.2", letterSpacing: "-0.035em" }],
        h2: ["var(--t-h2)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
        h1: ["var(--t-h1)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
      },
      spacing: {
        nav: "var(--nav)",
        gut: "var(--gut)",
        gutter: "var(--gutter)",
        head: "var(--head-gap)",
      },
      height: { screen: "100svh" },
      minHeight: { screen: "100svh" },
      maxWidth: { wrap: "1280px", head: "760px" },
      transitionTimingFunction: { out: "cubic-bezier(.2, .7, .2, 1)" },
      // the floating call button's ring: runs out from the square and fades
      keyframes: {
        ring: { "0%": { transform: "scale(1)", opacity: "0.9" }, "100%": { transform: "scale(1.6)", opacity: "0" } },
        // a hero photograph on load: a warm-white cover lifts off it from the foot up while the picture settles
        curtain: { from: { transform: "scaleY(1)" }, to: { transform: "scaleY(0)" } },
        settle: { from: { transform: "scale(1.06)" }, to: { transform: "scale(1)" } },
        // the strip of photographs on the home page (the old site's moving row): one copy's width, then again
        strip: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        // the hero's construction lines draw themselves; its green rule runs out from the left; its logo rises
        draw: { from: { strokeDashoffset: "1" }, to: { strokeDashoffset: "0" } },
        "draw-x": { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
        rise: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        curtain: "curtain .9s cubic-bezier(.7, 0, .2, 1) both",
        settle: "settle 1.6s cubic-bezier(.2, .7, .2, 1) both",
        strip: "strip 80s linear infinite",
        draw: "draw 1.4s cubic-bezier(.6, 0, .2, 1) both",
        "draw-x": "draw-x .9s cubic-bezier(.6, 0, .2, 1) .5s both",
        rise: "rise .7s cubic-bezier(.2, .7, .2, 1) both",
      },
      transitionDuration: { DEFAULT: "180ms" },
    },
  },
  plugins: [],
};

export default config;
