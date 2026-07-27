module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      animation: {
        glow: "glow 2.4s ease-in-out infinite",
        float: "float 2s linear infinite",
        fadeOut: "fadeOut 1s ease-out forwards",
        spinSlow: "spinSlow 1.4s linear infinite",
        liquidGold: "liquidGold 1.4s ease-in-out infinite",
        liquidGoldSlow: "liquidGoldSlow 2.2s ease-in-out infinite",
        particleBurst: "particleBurst 0.6s ease-out forwards",
      },
      keyframes: {
        glow: {
          "0%, 100%": { textShadow: "0 0 4px #d4af37" },
          "50%": { textShadow: "0 0 10px #d4af37" },
        },
        float: {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
          "100%": { transform: "translateY(0)" },
        },
        fadeOut: {
          "0%": { opacity: 1 },
          "100%": { opacity: 0 },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        liquidGold: {
          "0%": { transform: "translateX(-80px)", opacity: 0.2 },
          "50%": { transform: "translateX(0px)", opacity: 0.35 },
          "100%": { transform: "translateX(80px)", opacity: 0.2 },
        },
        liquidGoldSlow: {
          "0%": { transform: "translateX(-100px)", opacity: 0.15 },
          "50%": { transform: "translateX(0px)", opacity: 0.3 },
          "100%": { transform: "translateX(100px)", opacity: 0.15 },
        },
        particleBurst: {
          "0%": { transform: "scale(0.2)", opacity: 1 },
          "100%": { transform: "scale(1)", opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};