const { winter } = require('daisyui/src/theming/themes');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors:{
        'brand': '#0a6379',
        // Text greys tinted with the brand colour, dark enough to read on glass
        'gray': {
          '500': '#3f5762',
          '600': '#2f4650',
          '700': '#243b46',
          '800': '#1a313c',
          '900': '#102a35',
        },
        'zeus': {
          '50': '#f5f6f0',
          '100': '#e9e9d8',
          '200': '#d4d3b4',
          '300': '#bcb888',
          '400': '#a8a167',
          '500': '#998f59',
          '600': '#83764b',
          '700': '#6a5c3e',
          '800': '#5a4d39',
          '900': '#4f4434',
          '950': '#32291f',
        },
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        winter: {
          ...winter,
          'secondary': '#0a6379',
          'secondary-content': '#ffffff',
          'base-content': '#243b46',
          '--rounded-btn': '9999px',
        },
      },
      "dracula",
    ],
  },
}
