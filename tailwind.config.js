/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black:         '#080808',
        'off-black':   '#111111',
        dark:          '#1a1a1a',
        border:        '#252525',
        cream:         '#f8f5f0',
        gold:          '#c8a96e',
        'gold-light':  '#e8c98e',
        'gold-dim':    'rgba(200,169,110,0.2)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['"Barlow"', 'sans-serif'],
        cond:  ['"Barlow Condensed"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
