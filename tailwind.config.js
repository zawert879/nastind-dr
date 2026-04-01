/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{svelte,js,ts}'],
  theme: {
    extend: {
      colors: {
        luxury: {
          50: '#faf8f3',
          100: '#f5f1e8',
          200: '#ede7db',
          300: '#e5dcc8',
          400: '#d9cdb3',
          500: '#c4b5a0',
          600: '#a89370',
          700: '#8b7355',
          800: '#6f5a45',
          900: '#5a4839',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
    },
  },
};
