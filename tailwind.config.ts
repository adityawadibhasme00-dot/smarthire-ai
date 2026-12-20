import type { Config } from 'tailwindcss';

/* SmartHire AI sharp-edge theme.
   primary = signal orange, secondary = amber, danger = brick red, accent = paper.
   Flat solid color only; radius is 0 everywhere (enforced in globals.css). */
export default {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0b0b0b',
        foreground: '#f2ede3',
        card: '#141210',
        border: 'rgba(232,224,208,0.14)',
        primary: '#ff4d00',
        secondary: '#eaaa00',
        accent: '#e8e0d0',
        danger: '#c1272d'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Archivo', 'Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        hard: '8px 8px 0 0 #ff4d00',
        'hard-sm': '4px 4px 0 0 #ff4d00'
      }
    }
  },
  plugins: []
} satisfies Config;
