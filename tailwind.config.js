/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F6F2FD',
          100: '#EDE4FB',
          200: '#D9C6F5',
          300: '#C0A3ED',
          400: '#A578E0',
          500: '#8A52D4',
          600: '#7134C4',
          700: '#5C299F',
          800: '#48207D',
          900: '#341760'
        },
        ink: {
          900: '#1E1726',
          700: '#39303F',
          500: '#655B70',
          300: '#9A90A3',
          100: '#E7E1EE'
        },
        surface: {
          DEFAULT: '#FCFAFE',
          muted: '#F3EEFA',
          card: '#FFFFFF'
        },
        success: '#1B9C63',
        warning: '#C97A1F',
        danger: '#D2434F',
        gold: '#C79A3F'
      },
      fontFamily: {
        sans: [
          '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto',
          '"Helvetica Neue"', 'Arial', '"Noto Sans"', 'sans-serif'
        ]
      },
      borderRadius: {
        card: '18px',
        pill: '999px'
      },
      boxShadow: {
        soft: '0 2px 10px rgba(52, 23, 96, 0.06)',
        card: '0 4px 20px rgba(52, 23, 96, 0.08)',
        lift: '0 10px 30px rgba(52, 23, 96, 0.14)'
      },
      maxWidth: {
        content: '1360px'
      }
    }
  },
  plugins: []
}
