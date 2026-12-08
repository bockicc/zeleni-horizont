import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#F5F1E8',
          secondary: '#EBE3D5',
          deep: '#1C2A21',
          surface: '#FCFAF6',
        },
        brand: {
          DEFAULT: '#2F5C39',
          hover: '#244A2F',
          muted: '#7C8F63',
        },
        accent: {
          DEFAULT: '#C86A4A',
          hover: '#B55B3E',
          secondary: '#7C8F63',
        },
        text: {
          primary: '#19231B',
          secondary: '#596359',
          inverse: '#F6F2EA',
        },
        border: {
          DEFAULT: '#D9CFC0',
          strong: '#BFB3A2',
        },
        success: '#2E7D32',
        warning: '#C77700',
        danger: '#B3261E',
      },
      fontFamily: {
        heading: ['Newsreader', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        image: '16px',
        button: '10px',
        input: '10px',
      },
      boxShadow: {
        soft: '0 8px 24px rgba(27, 36, 29, 0.06)',
        lift: '0 20px 50px rgba(27, 36, 29, 0.10)',
        overlay: '0 24px 80px rgba(27, 36, 29, 0.18)',
      },
    },
  },
  plugins: [],
} satisfies Config;
