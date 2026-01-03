/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Modern SaaS Palette (No Green)
        background: "#f8fafc",
        foreground: "#0f172a",
        muted: "#475569",
        soft: "#f1f5f9",
        border: "#e2e8f0",
        
        // Primary: Soft Indigo (trust + professionalism)
        primary: {
          DEFAULT: "#4f46e5",
          hover: "#4338ca",
          foreground: "#ffffff",
        },
        
        // Accent
        accent: "#6366f1",
        
        // Secondary
        secondary: {
          DEFAULT: "#f8fafc",
          foreground: "#0f172a",
        },
        
        // Support Colors (No Green - using Blue/Purple/Amber/Red)
        success: {
          DEFAULT: "#3b82f6", // Blue instead of green
          foreground: "#ffffff",
          soft: "#dbeafe",
        },
        warning: {
          DEFAULT: "#f59e0b",
          foreground: "#ffffff",
          soft: "#fef3c7",
        },
        error: {
          DEFAULT: "#dc2626",
          foreground: "#ffffff",
          soft: "#fee2e2",
        },
        info: {
          DEFAULT: "#0ea5e9",
          foreground: "#ffffff",
          soft: "#e0f2fe",
        },
        
        // Sidebar
        sidebar: {
          bg: "#0f172a",
          text: "#cbd5e1",
          active: "#1e293b",
        },
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.25rem",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgb(0 0 0 / 0.05)",
        premium: "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.05)",
        card: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        lift: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.05)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
