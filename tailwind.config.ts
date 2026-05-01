import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        gold: {
          DEFAULT: "hsl(var(--gold))",
          glow: "hsl(var(--gold-glow))",
        },
        silver: {
          DEFAULT: "hsl(var(--silver))",
          dark: "hsl(var(--silver-dark))",
        },
        ink: "hsl(var(--ink))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        "fade-in": { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "fade-in-slow": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 30px hsl(41 80% 55% / 0.3), 0 0 60px hsl(41 80% 50% / 0.15)" },
          "50%": { boxShadow: "0 0 50px hsl(41 90% 60% / 0.55), 0 0 110px hsl(41 90% 55% / 0.3)" },
        },
        "smoke": {
          "0%": { transform: "translateX(-10%) translateY(0) scale(1)", opacity: "0.0" },
          "50%": { opacity: "0.35" },
          "100%": { transform: "translateX(10%) translateY(-30px) scale(1.15)", opacity: "0" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 1s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in-slow": "fade-in-slow 1.8s ease-out both",
        "pulse-gold": "pulse-gold 3s ease-in-out infinite",
        "smoke": "smoke 12s ease-in-out infinite",
        "shimmer": "shimmer 6s linear infinite",
      },
      backgroundImage: {
        "gradient-gold": "var(--gradient-gold)",
        "gradient-silver": "var(--gradient-silver)",
        "gradient-dark": "var(--gradient-dark)",
      },
      boxShadow: {
        gold: "var(--shadow-gold)",
        cinematic: "var(--shadow-cinematic)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
