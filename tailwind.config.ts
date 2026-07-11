import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        black:    '#050505',
        ink:      '#0d0d0d',
        ink2:     '#141414',
        ink3:     '#1e1e1e',
        border:   '#252525',
        border2:  '#333333',
        gold:     '#c8a84b',
        gold2:    '#e8cc7a',
        offwhite: '#f8f7f4',
        muted:    '#6a6a6a',
        subtle:   '#9a9a9a',
      },
      fontFamily: {
        syne:      ['var(--font-syne)', 'sans-serif'],
        inter:     ['var(--font-inter)', 'sans-serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        fadeUp:  'fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        fadeUp:  { from: { opacity: '0', transform: 'translateY(22px)' }, to: { opacity: '1', transform: 'none' } },
      },
    },
  },
  plugins: [],
}
export default config
