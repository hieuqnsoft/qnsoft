import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#ffffff',
        surface: {
          DEFAULT: '#f4f6f8',
          strong: '#eaeef3',
        },
        ink: {
          DEFAULT: '#142030',
          muted: '#516072',
        },
        border: '#e3e8ee',
        brand: {
          DEFAULT: '#5AB987',
          deep: '#5AB987',
          hover: '#48a373',
          soft: '#eaf7f0',
          dark: '#48a373',
          light: '#5AB987',
          dim: '#eaf7f0',
        },
        'slate-brand': '#435365',
        footer: {
          DEFAULT: '#0b1b24',
          surface: 'rgba(255, 255, 255, 0.06)',
          border: 'rgba(255, 255, 255, 0.12)',
        },
        navy: {
          DEFAULT: '#142030',
          mid: '#1e293b',
          dark: '#0b1b24',
          sub: '#334155',
        },
        qntext: {
          base: '#142030',
          muted: '#516072',
          sub: '#64748b',
        },
      },
      boxShadow: {
        '2xs': '0 1px 1px 0 rgb(0 0 0 / 0.04)',
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      spacing: {
        22: '5.5rem',
      },
      opacity: {
        6: '0.06',
        8: '0.08',
        12: '0.12',
        78: '0.78',
        92: '0.92',
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Be Vietnam Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
}
