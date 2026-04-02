/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    fontFamily: {
      sans: ["Roboto Slab", "serif"],
      // sans: ["Inter", "sans-serif"],
    },

    extend: {
      colors: {
        background: "hsl(220, 26%, 14%)",
        foreground: "hsl(210, 40%, 98%)",

        card: "hsl(222, 47%, 11%)",
        "card-foreground": "hsl(210, 40%, 98%)",

        popover: "hsl(222, 47%, 11%)",
        "popover-foreground": "hsl(210, 40%, 98%)",

        primary: "hsl(189, 94%, 43%)",
        "primary-foreground": "hsl(220, 26%, 14%)",

        secondary: "hsl(271, 81%, 56%)",
        "secondary-foreground": "hsl(210, 40%, 98%)",

        muted: "hsl(217, 33%, 17%)",
        "muted-foreground": "hsl(215, 20%, 65%)",

        accent: "hsl(189, 94%, 43%)",
        "accent-foreground": "hsl(220, 26%, 14%)",

        destructive: "hsl(0, 84%, 60%)",
        "destructive-foreground": "hsl(210, 40%, 98%)",

        border: "hsl(217, 33%, 17%)",
        input: "hsl(217, 33%, 17%)",
        ring: "hsl(189, 94%, 43%)",

        // Custom Portfolio Colors
        "hero-gradient-start": "hsl(189, 94%, 43%)",
        "hero-gradient-end": "hsl(271, 81%, 56%)",
        "card-border": "hsl(217, 33%, 25%)",
        "stat-highlight": "hsl(189, 94%, 43%)",
      },

      boxShadow: {
        glow: "0 0 40px hsl(189, 94%, 43%, 0.3)",
        card: "0 10px 30px -10px hsl(0, 0%, 0%, 0.5)",
      },

      borderRadius: {
        lg: "0.75rem",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      transitionProperty: {
        smooth: "all",
      },

      transitionDuration: {
        smooth: "300ms",
      },
    },
  },

  plugins: [],
};
