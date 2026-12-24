/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: {
          50: '#F0F4FA',
          100: '#DCE5F2',
          200: '#BACCE5',
          700: '#1D3557',
          800: '#132642',
          900: '#0B192E',
          950: '#081221',
        },
        electric: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          500: '#2563EB',
          600: '#1D4ED8',
          400: '#3B82F6',
        },
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(11, 25, 46, 0.04), 0 4px 16px rgba(11, 25, 46, 0.04)',
        elevated: '0 12px 32px -8px rgba(11, 25, 46, 0.12)',
      },
    },
  },
  plugins: [],
};
