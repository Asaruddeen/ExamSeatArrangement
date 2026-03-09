module.exports = {
  darkMode: 'class', // This enables class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'college-bg': "url('./src/assets/college-bg.jpg')",
      },
    },
  },
  plugins: [],
}