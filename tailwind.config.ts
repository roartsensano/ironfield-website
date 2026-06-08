import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        carbon: '#07090C',
        graphite: '#10141A',
        steel: '#252B33',
        concrete: '#F5F2EB',
        ash: '#9AA0A8',
        amber: '#F68B1F',
        copper: '#C56C17'
      },
      fontFamily: {
        display: ['var(--font-space)', 'Inter', 'sans-serif'],
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace']
      },
      boxShadow: {
        panel: '0 26px 90px rgba(0,0,0,.44)',
        glow: '0 0 42px rgba(242,161,0,.16)'
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(255,255,255,.065) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.065) 1px, transparent 1px)',
        scan: 'linear-gradient(90deg, transparent, rgba(242,161,0,.18), transparent)'
      }
    }
  },
  plugins: []
};

export default config;
