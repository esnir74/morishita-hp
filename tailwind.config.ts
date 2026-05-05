import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#F6F8FA',
        linen: '#EDF3F6',
        ink: '#17212B',
        soot: '#0B1F2A',
        muted: '#5F6F7A',
        line: '#D9E3E8',
        accent: '#00A6D6',
        copper: '#2E6F88',
        water: '#0F4C63',
      },
      fontFamily: {
        sans: ['var(--font-noto-sans-jp)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-noto-serif-jp)', 'serif'],
        display: ['var(--font-cormorant)', 'serif'],
      },
      boxShadow: {
        soft: '0 22px 70px rgba(11, 31, 42, 0.13)',
      },
    },
  },
  plugins: [],
};

export default config;
