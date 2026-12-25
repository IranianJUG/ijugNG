const { winter, night } = require('daisyui/src/theming/themes');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['selector', '[data-theme="night"]'],
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors:{
        // These follow the light or dark style; their values are in src/styles.scss
        'brand': 'rgb(var(--brand-rgb) / <alpha-value>)',
        'gray': {
          '500': 'rgb(var(--gray-500) / <alpha-value>)',
          '600': 'rgb(var(--gray-600) / <alpha-value>)',
          '700': 'rgb(var(--gray-700) / <alpha-value>)',
          '800': 'rgb(var(--gray-800) / <alpha-value>)',
          '900': 'rgb(var(--gray-900) / <alpha-value>)',
        },
        'danger': 'rgb(var(--danger) / <alpha-value>)',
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
      {
        night: {
          ...night,
          'secondary': '#0f7d98',
          'secondary-content': '#ffffff',
          'base-100': '#0e2632',
          'base-200': '#12303d',
          'base-300': '#1a3f4e',
          'base-content': '#cddce2',
          '--rounded-btn': '9999px',
        },
      },
    ],
  },
}
