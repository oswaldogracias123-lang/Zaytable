/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EE', // Signature Cream — main backgrounds
        burgundy: {
          DEFAULT: '#6B0F1A', // Royal Burgundy — primary brand
          deep: '#4A0A12',
          soft: '#F4E4DF',
          tint: '#FBEFEA',
        },
        sand: '#F5ECDD',
        line: '#EADFCF',
        ink: '#21150F',
        muted: '#76655B',
        leaf: '#2F6B3A',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Archivo', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      maxWidth: { wrap: '1280px' },
      borderRadius: { '4xl': '6px' },
      transitionTimingFunction: { soft: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
