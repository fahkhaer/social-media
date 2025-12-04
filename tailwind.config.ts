import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const sizes: Record<string, string> = {
  'display-3xl': 'display-3xl',
  'display-2xl': 'display-2xl',
  'display-xl': 'display-xl',
  'display-lg': 'display-lg',
  'display-md': 'display-md',
  'display-sm': 'display-sm',
  'display-xs': 'display-xs',
  'text-xl': 'text-xl',
  'text-lg': 'text-lg',
  'text-md': 'text-md',
  'text-sm': 'text-sm',
  'text-xs': 'text-xs',
};

const weights: Record<string, string> = {
  regular: 'regular',
  medium: 'medium',
  semibold: 'semibold',
  bold: 'bold',
  extrabold: 'extrabold',
};

const customTextPlugin = plugin(({ addUtilities }) => {
  const utilities: Record<string, any> = {};

  for (const [sizeKey, sizeVal] of Object.entries(sizes)) {
    for (const [weightKey, weightVal] of Object.entries(weights)) {
      utilities[`.${sizeKey}-${weightKey}`] = {
        fontSize: `var(--${sizeVal})`,
        lineHeight: `var(--${sizeVal}-line)`,
        fontWeight: `var(--font-weight-${weightVal})`,
        letterSpacing: `var(--${sizeVal}-tracking, normal)`,
      };
    }
  }

  addUtilities(utilities);
});

export default {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          white: '#FFFFFF',
          black: '#000000',
          background: '#FAFAFA',
          foreground: '#181D27',
        },
        neutral: {
          25: '#FDFDFD',
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E9EAEB',
          300: '#D5D7DA',
          400: '#A4A7AE',
          500: '#717680',
          600: '#535862',
          700: '#414651',
          800: '#252B37',
          900: '#181D27',
          950: '#0A0D12',
        },
        primary: {
          25: '#F6F9FE',
          300: '#6936F2',
          500: '#7F51F9',
          600: '#6936F2',
        },
        red: '#D9206E',
        green: '#079455',
        yellow: '#FDB022',
      },
      spacing: {
        '1.5': '0.375rem', // 6px
        '3': '0.75rem', // 12px
        '35': '8.75rem', // 140px
      },

      borderRadius: {
        xxs: '0.125rem', // 2px
        sm: '0.375rem', // 6px
        lg: '0.625rem', // 10px
        '4xl': '1.5rem', // 24px
      },
    },
  },
  plugins: [customTextPlugin],
} satisfies Config;
