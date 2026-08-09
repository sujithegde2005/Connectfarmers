import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        farm: {
          50: '#f2f9f4',
          100: '#e1f2e5',
          200: '#c4e5cd',
          300: '#97d1a7',
          400: '#62b57b',
          500: '#3e995a',
          600: '#2e7d43',
          700: '#266437',
          800: '#22502f',
          900: '#1d4229',
          950: '#0b2414',
        },
        harvest: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        earth: {
          50: '#faf5f0',
          100: '#f3e8dc',
          200: '#e4cdb5',
          300: '#d1ab89',
          400: '#be875e',
          500: '#a96a40',
          600: '#8c5033',
          700: '#713e2b',
          800: '#5c3327',
          900: '#4c2b22',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'farm-sm': '0 2px 8px -2px rgba(30, 77, 43, 0.08)',
        'farm-md': '0 8px 24px -4px rgba(30, 77, 43, 0.12)',
        'farm-lg': '0 16px 32px -6px rgba(30, 77, 43, 0.16)',
      }
    },
  },
  plugins: [],
};
export default config;
