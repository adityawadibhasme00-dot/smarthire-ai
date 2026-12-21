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
        background: '#FDF2F5',
        foreground: '#141210',
        card: '#FFFFFF',
        border: 'rgba(20,18,16,0.14)',
        primary: '#DB2777',
        secondary: '#9D174D',
        accent: '#44403C',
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
