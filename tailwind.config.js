/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1700px',
      },
    },
    extend: {
      colors: {
        background: '#0D1117',
        primary: '#39FF14',
      },
      fontFamily: {
        actioness: ['Actioness', 'sans-serif'],
        parker: ['Parker', 'sans-serif'],
        dayleen: ['"Dayleen Sans Serif"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
