/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        saki: {
          // New approved palette (from the SAKI logo)
          teal: '#0E4D45',
          'teal-dark': '#093530',
          orange: '#D9771E',
          'orange-hover': '#B86114',
          tint: '#FDF1E2',
          cream: '#F3EBDD',
          beige: '#EAE0CE',
          ivory: '#FFFDF9',
          border: '#DFD3BE',
          ink: '#1C2422',
          slate: '#5E5A52',
          badge: '#9A4B0A',
          danger: '#8A1C1C',
          sage: '#DCEBE0',
          // Old colours, kept only so the old unused pages do not break
          navy: '#1B2A4A',
          green: '#2E6F40',
          gold: '#C59B38',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
