/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#F7F3EA',
        surface: '#FFFDF8',
        'surface-alt': '#FBF8F1',
        ink: '#1F1D1A',
        'ink-body': '#3A362F',
        'ink-muted': '#6B6459',
        'ink-faint': '#8A8172',
        line: '#E3DCCC',
        'line-soft': '#EFE9DB',
        jade: '#2E6B54',
        'jade-tint': '#EDF2EF',
        'jade-border': '#CFE0D7',
        'jade-text': '#23443A',
        gold: '#B48A3C',
        'gold-bar': '#F2C244',
        hint: { bg: '#FBF6E9', border: '#DCCFA8', text: '#5C5340' },
        err: { bg: '#FBEDE9', border: '#EAC9BF', text: '#7A3524', mark: '#A9462F' },
        toast: { bg: '#24211D', text: '#F7F3EA' },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif"', 'serif'],
      },
      keyframes: {
        stoneIn: { from: { transform: 'scale(.6)', opacity: '0' }, to: { transform: 'scale(1)', opacity: '1' } },
        fadeUp: { from: { transform: 'translateY(6px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        ringPulse: { '0%, 100%': { opacity: '.45' }, '50%': { opacity: '1' } },
        barGrow: { from: { width: '0' } },
      },
      animation: {
        stoneIn: 'stoneIn .18s ease-out',
        fadeUp: 'fadeUp .25s ease-out',
        ringPulse: 'ringPulse 1.8s ease-in-out infinite',
        barGrow: 'barGrow .6s ease-out',
      },
    },
  },
  plugins: [],
}
