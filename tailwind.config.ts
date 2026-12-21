import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a',
        body: '#3f3f46',
        line: '#e5e7eb',
        soft: '#f5f5f5',
        whatsapp: { DEFAULT: '#1fa83a', dark: '#188a2f' },
      },
      fontFamily: {
        sans: ['var(--font-montserrat)', 'var(--font-arabic)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
