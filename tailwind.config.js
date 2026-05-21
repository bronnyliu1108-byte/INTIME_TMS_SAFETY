/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        tms: {
          navy: '#18202f',
          sidebar: '#171e2d',
          blue: '#2563eb',
          line: '#e5e7eb',
          page: '#f3f6f9',
        },
      },
      boxShadow: {
        panel: '0 1px 2px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
}
