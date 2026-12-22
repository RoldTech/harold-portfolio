/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: 'rgb(var(--c-void) / <alpha-value>)',
        canvas: 'rgb(var(--c-base) / <alpha-value>)',
        charcoal: 'rgb(var(--c-charcoal) / <alpha-value>)',
        graphite: 'rgb(var(--c-graphite) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        steel: 'rgb(var(--c-steel) / <alpha-value>)',
        dim: 'rgb(var(--c-dim) / <alpha-value>)',
        silver: 'rgb(var(--c-silver) / <alpha-value>)',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      keyframes: {
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
        flicker: { '0%,100%': { opacity: '1' }, '92%': { opacity: '1' }, '93%': { opacity: '.55' }, '94%': { opacity: '1' }, '97%': { opacity: '.7' } },
      },
      animation: { blink: 'blink 1s steps(1) infinite', flicker: 'flicker 6s linear infinite' },
    },
  },
  plugins: [],
}
