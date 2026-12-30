/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'rgb(var(--c-obsidian) / <alpha-value>)',
        charcoal: 'rgb(var(--c-charcoal) / <alpha-value>)',
        graphite: 'rgb(var(--c-graphite) / <alpha-value>)',
        ash: 'rgb(var(--c-ash) / <alpha-value>)',
        fog: 'rgb(var(--c-fog) / <alpha-value>)',
        chalk: 'rgb(var(--c-chalk) / <alpha-value>)',
        pure: 'rgb(var(--c-pure) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Space Grotesk"', 'sans-serif'],
        grotesk: ['"Space Grotesk"', '"Inter"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        ultra: '0.24em',
        editorial: '-0.04em',
      },
      lineHeight: {
        monumental: '0.86',
      },
    },
  },
  plugins: [],
};
