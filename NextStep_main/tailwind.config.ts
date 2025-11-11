import type { Config } from "tailwindcss"
import { themeConfig } from "./lib/theme-config"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: themeConfig.colors.primary[500],
          foreground: "hsl(var(--primary-foreground))",
          50: themeConfig.colors.primary[50],
          100: themeConfig.colors.primary[100],
          200: themeConfig.colors.primary[200],
          300: themeConfig.colors.primary[300],
          400: themeConfig.colors.primary[400],
          500: themeConfig.colors.primary[500],
          600: themeConfig.colors.primary[600],
          700: themeConfig.colors.primary[700],
          800: themeConfig.colors.primary[800],
          900: themeConfig.colors.primary[900],
        },
        secondary: {
          DEFAULT: themeConfig.colors.secondary[500],
          foreground: "hsl(var(--secondary-foreground))",
          50: themeConfig.colors.secondary[50],
          100: themeConfig.colors.secondary[100],
          200: themeConfig.colors.secondary[200],
          300: themeConfig.colors.secondary[300],
          400: themeConfig.colors.secondary[400],
          500: themeConfig.colors.secondary[500],
          600: themeConfig.colors.secondary[600],
          700: themeConfig.colors.secondary[700],
          800: themeConfig.colors.secondary[800],
          900: themeConfig.colors.secondary[900],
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
          orange: themeConfig.colors.accent.orange,
          purple: themeConfig.colors.accent.purple,
          pink: themeConfig.colors.accent.pink,
          yellow: themeConfig.colors.accent.yellow,
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-in-left": "slide-in-left 0.5s ease-out",
        "slide-in-right": "slide-in-right 0.5s ease-out",
        "scale-in": "scale-in 0.3s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
