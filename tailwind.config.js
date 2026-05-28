/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        sunset: {
          50: "#fff5ed",
          100: "#ffe8d4",
          200: "#ffc9a0",
          300: "#ffa86b",
          400: "#ff8545",
          500: "#ff6b2b",
          600: "#f54e12",
          700: "#cb390b",
          800: "#a12f10",
          900: "#822a10",
        },
        vinyl: {
          50: "#f6f6f9",
          100: "#ecedf2",
          200: "#d4d6e3",
          300: "#afb2cb",
          400: "#8489ae",
          500: "#656b95",
          600: "#50557b",
          700: "#414564",
          800: "#393c55",
          900: "#1a1c2e",
          950: "#0f1120",
        },
        rosegold: {
          400: "#f0a8b6",
          500: "#e8889e",
          600: "#d4687d",
        },
      },
      backgroundImage: {
        "citypop-gradient":
          "linear-gradient(135deg, #0f1120 0%, #1a1c2e 30%, #2d1b36 60%, #1a1c2e 100%)",
        "sunset-gradient":
          "linear-gradient(180deg, #ff6b2b 0%, #e8889e 50%, #7c3aed 100%)",
        "vinyl-shine":
          "repeating-radial-gradient(circle at 50% 50%, transparent 0%, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        grain: "grain 0.5s steps(4) infinite",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "20%": { transform: "translate(-10%, 5%)" },
          "30%": { transform: "translate(5%, -10%)" },
          "40%": { transform: "translate(-5%, 15%)" },
          "50%": { transform: "translate(-10%, 5%)" },
          "60%": { transform: "translate(15%, 0)" },
          "70%": { transform: "translate(0, 10%)" },
          "80%": { transform: "translate(-15%, 0)" },
          "90%": { transform: "translate(10%, 5%)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
