/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',      // background (60%)
        sage: { DEFAULT: '#3D5A45', soft: '#A9C4B0' }, // primary (30%)
        terracotta: '#C86D51', // accent (10%)
        ink: '#16201A',        // dark-mode background
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
