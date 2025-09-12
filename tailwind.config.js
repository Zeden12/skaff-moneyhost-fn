/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // gap: {
      //   0: "0px",
      //   1: "0.25rem",
      //   2: "0.5rem",
      //   3: "0.75rem",
      //   4: "1rem",
      //   6: "1.5rem",
      //   8: "2rem",
      // },
      // colors: {
      //   blue: {
      //     600: "#2563eb",
      //     700: "#1d4ed8",
      //   },
      //   green: {
      //     400: "#4ade80",
      //     500: "#22c55e",
      //     600: "#16a34a",
      //     700: "#15803d",
      //   },
      //   red: {
      //     400: "#f87171",
      //     500: "#ef4444",
      //   },
      //   pink: {
      //     500: "#ec4899",
      //   },
      //   purple: {
      //     400: "#a78bfa",
      //     500: "#8b5cf6",
      //   },
      //   yellow: {
      //     500: "#eab308",
      //   },
      //   slate: {
      //     600: "#475569",
      //     700: "#334155",
      //     800: "#1e293b",
      //     900: "#0f172a",
      //     850: "#1a202c",
      //     950: "#0f172a",
      //   },
      //   gray: {
      //     300: "#d1d5db",
      //     400: "#9ca3af",
      //     500: "#6b7280",
      //     600: "#4b5563",
      //     700: "#374151",
      //     800: "#1f2937",
      //   },
      //   white: "#fff",
      // },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(59, 130, 246, 0.5)",
        "glow-red": "0 0 20px rgba(239, 68, 68, 0.5)",
        "glow-green": "0 0 20px rgba(16, 185, 129, 0.5)",
      },
    },
  },
  plugins: [],
};
