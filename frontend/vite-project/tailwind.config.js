const colors = require('tailwindcss/colors');

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1e3a8a' }, // Deep blue
        accent: { DEFAULT: '#10b981' },  // Emerald green
        background: { DEFAULT: '#f3f4f6' }, // Light gray
        card: { DEFAULT: '#ffffff' },
        text: { DEFAULT: '#1f2937' }, // Dark gray
        muted: { DEFAULT: '#6b7280' }, // Muted gray
        highlight: { DEFAULT: '#f59e42' }, // Orange accent
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px 0 rgba(30, 58, 138, 0.08)',
      },
    },
  },
  plugins: [],
}; 