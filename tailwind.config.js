/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-dark-purple': 'linear-gradient(to right bottom, #4a148c, #311b92)',
      },
    },
  },
  daisyui: {
    themes: [
      {
        'dark-purple': {
          primary: '#9c27b0',
          secondary: '#7b1fa2',
          accent: '#6a1b9a',
          neutral: '#2a2139',
          'base-100': '#1a1625',
          'base-content': '#e9e6f0',
        },
      },
    ],
  },
  plugins: [require('daisyui')],
}
