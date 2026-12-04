/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        saki: {
          navy: '#1B2A4A',
          orange: '#E85D22',
          'orange-hover': '#C94B16',
          green: '#2E6F40',
          gold: '#C59B38',
          cream: '#FAF8F5',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
