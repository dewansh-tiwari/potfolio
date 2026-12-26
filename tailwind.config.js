/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#0B0E17',
        card: '#131B26',
        surface: '#182230',
        stroke: '#293444',
        tealAccent: '#FB923C',
        purpleAccent: '#EA580C',
        blueAccent: '#F97316',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(2, 6, 23, 0.06), 0 4px 16px rgba(2, 6, 23, 0.06)',
        elevated: '0 16px 40px -12px rgba(2, 6, 23, 0.35)',
        glass: '0 8px 32px rgba(2, 6, 23, 0.28)',
      },
    },
  },
  plugins: [],
};
