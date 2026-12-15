import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F1E2B',
        ink2: '#132737',
        ink3: '#1B3345',
        paper: '#EFEAE2',
        paper2: '#F7F4EE',
        line: 'rgba(239,234,226,.18)',
        resolved: '#1FA7B8',
        clash: '#D6246E',
        supply: '#2BB3C0',
        returnair: '#E08A1E',
        chw: '#2F63D9',
        hws: '#D9472B',
        muted: '#6D7D88',
        offwhite: '#EFEAE2',
        subtle: '#8C959D',
        border: '#274052',
        border2: '#355165',
      },
      fontFamily: {
        sans: ['var(--font-plex)', 'var(--font-plex-arabic)', 'sans-serif'],
        body: ['var(--font-plex)', 'var(--font-plex-arabic)', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
