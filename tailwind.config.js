/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A1B2E',
        panel: '#0F2740',
        panel2: '#123253',
        cyan: '#6FCBE8',
        cyanBright: '#9FE3FF',
        paper: '#EAF3FA',
        muted: '#7C93A8',
        amber: '#FFB454',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        blueprint:
          'linear-gradient(rgba(111,203,232,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(111,203,232,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
        gridSmall: '10px 10px',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.2 },
        },
        draw: {
          from: { strokeDashoffset: 1000 },
          to: { strokeDashoffset: 0 },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        blink: 'blink 1.6s ease-in-out infinite',
        draw: 'draw 2s ease-out forwards',
        scan: 'scan 3s linear infinite',
      },
    },
  },
  plugins: [],
}
