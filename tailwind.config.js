const colors = require('tailwindcss/colors')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/containers/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // cores do tema em variáveis CSS (globals.css): "white" é a cor do texto e vira escura no tema claro
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)',
        panel: 'rgb(var(--panel) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        white: 'rgb(var(--fg) / <alpha-value>)',
        snow: '#fff', // branco de verdade, pra texto em cima do rosa
        pink: {
          ...colors.pink,
          200: 'rgb(var(--pink-200) / <alpha-value>)',
          300: 'rgb(var(--pink-300) / <alpha-value>)',
          400: 'rgb(var(--pink-400) / <alpha-value>)',
        },
        rose: { ...colors.rose, 400: 'rgb(var(--rose-400) / <alpha-value>)' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
        pixel: ['var(--font-pixel)', 'monospace'],
      },
    },
  },
  plugins: [],
}
