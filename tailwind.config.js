/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDF9F1',
          100: '#FAF3E8',
          200: '#F3E7D3',
          300: '#E8D6B8',
        },
        clay: {
          50: '#FBEEE6',
          100: '#F6DCCE',
          400: '#D9763D',
          500: '#C8501E',
          600: '#A93F14',
          700: '#8C3410',
        },
        cocoa: {
          400: '#6E5747',
          500: '#563F30',
          700: '#4A3527',
          900: '#3B2A20',
        },
        sage: {
          300: '#C8CEB4',
          500: '#8A9B6E',
          600: '#71835A',
        },
        mustard: {
          400: '#D9A441',
          500: '#C08A2D',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 6px 18px -6px rgba(107, 68, 35, 0.22)',
        'warm-lg': '0 14px 34px -12px rgba(107, 68, 35, 0.3)',
      },
      rotate: {
        '-2': '-2deg',
        '2': '2deg',
      },
    },
  },
  plugins: [],
};
