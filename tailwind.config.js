/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        md: '2rem',
        lg: '2rem',
        xl: '2rem',
        '2xl': '2rem',
      },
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
        surface: '#161B22',
        primary: '#39FF14',
      },
      fontFamily: {
        actioness: ['Actioness', 'sans-serif'],
        parker: ['Parker', 'sans-serif'],
        dayleen: ['"Dayleen Sans Serif"', 'sans-serif'],
      },
      fontSize: {
        'fluid-xs': ['clamp(0.625rem, 0.6rem + 0.15vw, 0.75rem)', { lineHeight: '1.4' }],
        'fluid-sm': ['clamp(0.75rem, 0.7rem + 0.2vw, 0.875rem)', { lineHeight: '1.5' }],
        'fluid-base': ['clamp(0.875rem, 0.8rem + 0.25vw, 1rem)', { lineHeight: '1.6' }],
        'fluid-lg': ['clamp(1rem, 0.9rem + 0.35vw, 1.25rem)', { lineHeight: '1.5' }],
        'fluid-xl': ['clamp(1.25rem, 1rem + 0.6vw, 1.5rem)', { lineHeight: '1.4' }],
        'fluid-2xl': ['clamp(1.5rem, 1.2rem + 1vw, 2rem)', { lineHeight: '1.3' }],
        'fluid-3xl': ['clamp(1.75rem, 1.3rem + 1.5vw, 2.5rem)', { lineHeight: '1.2' }],
        'fluid-4xl': ['clamp(2rem, 1.5rem + 2vw, 3.5rem)', { lineHeight: '1.1' }],
        'fluid-5xl': ['clamp(2.5rem, 1.8rem + 3vw, 5rem)', { lineHeight: '0.95' }],
      },
    },
  },
  plugins: [],
};
