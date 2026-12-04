/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#111C33',
        cobalt: '#2457E6',
        ice: '#C7DDF8',
        'neutral-blue': '#F3F6FA',
        'blue-edge': '#D6E1EF',
      },
    },
  },
  plugins: [],
};
