/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.css"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          dark: "rgb(var(--color-primary-dark) / <alpha-value>)",
          darker: "rgb(var(--color-primary-darker) / <alpha-value>)",
          light: "rgb(var(--color-primary-light) / <alpha-value>)",
          muted: "rgb(var(--color-primary-muted) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--color-secondary) / <alpha-value>)",
          dark: "rgb(var(--color-secondary-dark) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          soft: "rgb(var(--color-accent-soft) / <alpha-value>)",
        },
        background: {
          DEFAULT: "rgb(var(--color-background) / <alpha-value>)",
          alt: "rgb(var(--color-background-alt) / <alpha-value>)",
          muted: "rgb(var(--color-background-muted) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          elevated: "rgb(var(--color-surface-elevated) / <alpha-value>)",
        },
        text: {
          DEFAULT: "rgb(var(--color-text) / <alpha-value>)",
          secondary: "rgb(var(--color-text-secondary) / <alpha-value>)",
          muted: "rgb(var(--color-text-muted) / <alpha-value>)",
          inverse: "rgb(var(--color-text-inverse) / <alpha-value>)",
        },
        border: {
          DEFAULT: "rgb(var(--color-border) / <alpha-value>)",
          subtle: "rgb(var(--color-border-subtle) / <alpha-value>)",
          glass: "rgb(var(--color-border-glass) / <alpha-value>)",
        },
        glass: "rgb(var(--color-glass) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      borderRadius: {
        "ds-sm": "var(--radius-sm)",
        "ds-md": "var(--radius-md)",
        "ds-lg": "var(--radius-lg)",
        "ds-xl": "var(--radius-xl)",
        "ds-2xl": "var(--radius-2xl)",
        "ds-3xl": "var(--radius-3xl)",
        "ds-full": "var(--radius-full)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        button: "var(--shadow-button)",
        "button-hover": "var(--shadow-button-hover)",
        logo: "var(--shadow-logo)",
        "nav-inset": "var(--shadow-nav-inset)",
      },
      spacing: {
        section: "var(--space-section-y)",
        "section-lg": "var(--space-section-y-lg)",
        nav: "var(--space-nav-height)",
        "nav-lg": "var(--space-nav-height-lg)",
      },
      transitionTimingFunction: {
        smooth: "var(--ease-smooth)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        normal: "var(--duration-normal)",
        slow: "var(--duration-slow)",
      },
      maxWidth: {
        container: "80rem",
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, rgb(var(--color-primary)) 0%, rgb(var(--color-primary-dark)) 100%)",
        "gradient-hero":
          "linear-gradient(135deg, rgb(var(--color-overlay-start) / 0.92) 0%, rgb(var(--color-overlay-mid) / 0.78) 45%, rgb(var(--color-overlay-end) / 0.35) 100%)",
        "gradient-footer":
          "linear-gradient(180deg, rgb(var(--color-background-alt)) 0%, rgb(var(--color-primary-light)) 100%)",
        "gradient-divider":
          "linear-gradient(90deg, rgb(var(--color-primary)), rgb(var(--color-secondary)))",
        "gradient-spec-header":
          "linear-gradient(135deg, rgb(var(--color-primary-light)) 0%, rgb(var(--color-background-alt)) 100%)",
        "gradient-accent-block":
          "linear-gradient(135deg, rgb(var(--color-primary-light)), transparent)",
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out forwards",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
