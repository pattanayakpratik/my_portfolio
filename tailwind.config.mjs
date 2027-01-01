import plugin from "tailwindcss/plugin";

// Tailwind v3 can't apply an opacity modifier to `[var(--x)]`, so expose the
// theme variables as named colours: `bg-sec/15`, `border-white-icon-tr/50`.
const themeColor = (name) =>
  `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        sec: themeColor("sec"),
        "white-icon": themeColor("white-icon"),
        "white-icon-tr": themeColor("white-icon-tr"),
        container: themeColor("container"),
        "component-bg": themeColor("component-bg"),
      },
      spacing: {
        4.5: "1.125rem",
        9.5: "2.375rem",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
      },
      transitionDuration: {
        250: "250ms",
      },
      keyframes: {
        enter: {
          from: {
            opacity: 'var(--enter-opacity, 1)',
            transform: 'translateY(var(--enter-y, 0))',
          },
        },
        scaleAnim: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        'heart-pulse': {
          '0%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.1)' },
          '50%': { transform: 'scale(1)' },
          '75%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        in: 'enter 200ms ease-out',
        scale: 'scaleAnim 300ms ease-in-out',
        'heart-pulse': 'heart-pulse 0.6s ease-in-out',
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        ".fade-in": { "--enter-opacity": "0" },
        ".slide-in-from-top-3": { "--enter-y": "-0.75rem" },
        ".slide-in-from-bottom-3": { "--enter-y": "0.75rem" },
        ".scrollbar-thin": { "scrollbar-width": "thin" },
      });
    }),
  ],
};
