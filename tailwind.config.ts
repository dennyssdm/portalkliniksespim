import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        polriBrown: '#3A2415',
        polriGold: '#C9A227',
        polriMaroon: '#6E1E2D',
        polriBlack: '#111111',
        polriYellow: '#F4C430',
        polriWhite: '#FFFFFF',
        emergencyRed: '#B91C1C',
        softGold: '#FFF7D6',
        softBrown: '#F7F1EA',
        clinicGreen: '#2F6F4E'
      },
      boxShadow: {
        soft: '0 18px 50px rgba(17, 17, 17, 0.08)',
        gold: '0 18px 50px rgba(201, 162, 39, 0.22)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      }
    },
  },
  plugins: [],
};

export default config;
