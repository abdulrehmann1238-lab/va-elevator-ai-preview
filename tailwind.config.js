/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F6F2',
        surface: '#FFFFFF',
        sidebar: '#F0EFEA',
        primary: {
          DEFAULT: '#263C50', // Primary brand navy
          dark: '#1C2E3E',
          light: '#354E66',
        },
        secondary: {
          DEFAULT: '#647F91', // Secondary blue
          light: '#859EAF',
          dark: '#4F6676',
        },
        brand: {
          navy: '#263C50',
          blue: '#647F91',
          sage: '#819487',
          accent: '#B48C65',
        },
        content: {
          primary: '#252B33',
          secondary: '#737A83',
          muted: '#9DA4AD',
        },
        border: {
          DEFAULT: '#E7E5DF',
          subtle: '#EFECE6',
          strong: '#D5D2CA',
        },
        status: {
          success: '#66866E',
          warning: '#C69A5C',
          danger: '#B96C65',
          info: '#647F91',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(37, 43, 51, 0.04), 0 1px 2px rgba(37, 43, 51, 0.02)',
        'elevated': '0 4px 16px -2px rgba(37, 43, 51, 0.06), 0 2px 6px -1px rgba(37, 43, 51, 0.03)',
        'card': '0 2px 8px rgba(38, 60, 80, 0.04)',
        'dropdown': '0 10px 25px -5px rgba(38, 60, 80, 0.1), 0 8px 10px -6px rgba(38, 60, 80, 0.06)',
      },
      borderRadius: {
        'card': '14px',
      }
    },
  },
  plugins: [],
}
