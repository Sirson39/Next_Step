// Theme Configuration - Edit colors here for easy customization
export const themeConfig = {
  colors: {
    // Primary brand colors
    primary: {
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6", // Main primary
      600: "#2563eb",
      700: "#1d4ed8",
      800: "#1e40af",
      900: "#1e3a8a",
    },
    // Secondary/accent colors
    secondary: {
      50: "#f0fdf4",
      100: "#dcfce7",
      200: "#bbf7d0",
      300: "#86efac",
      400: "#4ade80",
      500: "#22c55e", // Main secondary
      600: "#16a34a",
      700: "#15803d",
      800: "#166534",
      900: "#14532d",
    },
    // Neutral colors
    neutral: {
      50: "#fafafa",
      100: "#f5f5f5",
      200: "#e5e5e5",
      300: "#d4d4d4",
      400: "#a3a3a3",
      500: "#737373",
      600: "#525252",
      700: "#404040",
      800: "#262626",
      900: "#171717",
    },
    // Accent colors
    accent: {
      orange: "#f97316",
      purple: "#a855f7",
      pink: "#ec4899",
      yellow: "#eab308",
    },
  },
  // Animation settings
  animations: {
    duration: {
      fast: "0.2s",
      normal: "0.3s",
      slow: "0.5s",
    },
    easing: {
      default: "cubic-bezier(0.4, 0, 0.2, 1)",
      bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    },
  },
  // Layout settings
  layout: {
    maxWidth: "1200px",
    padding: {
      mobile: "1rem",
      desktop: "2rem",
    },
  },
}

// CSS custom properties for dynamic theming
export const generateCSSVariables = () => {
  const { colors } = themeConfig
  return {
    "--color-primary-50": colors.primary[50],
    "--color-primary-100": colors.primary[100],
    "--color-primary-200": colors.primary[200],
    "--color-primary-300": colors.primary[300],
    "--color-primary-400": colors.primary[400],
    "--color-primary-500": colors.primary[500],
    "--color-primary-600": colors.primary[600],
    "--color-primary-700": colors.primary[700],
    "--color-primary-800": colors.primary[800],
    "--color-primary-900": colors.primary[900],

    "--color-secondary-50": colors.secondary[50],
    "--color-secondary-100": colors.secondary[100],
    "--color-secondary-200": colors.secondary[200],
    "--color-secondary-300": colors.secondary[300],
    "--color-secondary-400": colors.secondary[400],
    "--color-secondary-500": colors.secondary[500],
    "--color-secondary-600": colors.secondary[600],
    "--color-secondary-700": colors.secondary[700],
    "--color-secondary-800": colors.secondary[800],
    "--color-secondary-900": colors.secondary[900],
  }
}
