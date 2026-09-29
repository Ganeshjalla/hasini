/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#050505', 900: '#0A0A0A', 800: '#111111', 700: '#171717' },
        violet: { DEFAULT: '#8B5CF6' },
        electric: '#3B82F6',
        cyan: { DEFAULT: '#22D3EE' },
        blush: '#F472B6',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        flow: { '0%': { backgroundPosition: '0 0' }, '100%': { backgroundPosition: '0 24px' } },
        spin3d: {
          from: { transform: 'rotateX(-22deg) rotateY(0deg)' },
          to: { transform: 'rotateX(-22deg) rotateY(360deg)' },
        },
        breathe: {
          '0%,100%': { transform: 'scale(1)', opacity: '0.85' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
        nudge: {
          '0%,100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(12px)' },
        },
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
      },
      animation: {
        flow: 'flow 1.2s linear infinite',
        spin3d: 'spin3d 9s linear infinite',
        breathe: 'breathe 6s ease-in-out infinite',
        nudge: 'nudge 2.2s ease-in-out infinite',
        blink: 'blink 1s steps(1) infinite',
      },
    },
  },
  plugins: [],
}
