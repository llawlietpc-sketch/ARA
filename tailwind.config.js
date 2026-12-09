/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#120722',
          900: '#1a0b2e',
          800: '#251240',
          700: '#331a55',
          600: '#452570',
        },
        gold: {
          300: '#ffe08a',
          400: '#ffd166',
          500: '#f7c04a',
        },
        coral: {
          400: '#ff8f7a',
          500: '#ff7e5f',
          600: '#f26a4b',
        },
      },
      fontFamily: {
        display: ['Fredoka', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
