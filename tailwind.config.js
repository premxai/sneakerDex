/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#141414',
        accent: '#4361ee',
        success: '#2ecc71',
        danger: '#e74c3c',
      },
    },
  },
  plugins: [],
};
