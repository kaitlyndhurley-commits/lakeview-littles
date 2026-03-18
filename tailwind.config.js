/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: '#7B3F6E',  // berry — primary brand anchor
        coral:  '#E8634A',  // terracotta-coral — CTAs, highlights
        teal:   '#7BA8C4',  // lake blue — water/cool relief
        sunny:  '#F2C46D',  // honey — secondary accent
        mint:   '#8BAF8A',  // sage — parks/nature
        plum:   '#C4A8E8',  // soft lavender — infant age tag
        surface: '#FAFAF5', // warm cream
        'border-subtle': '#E4E4E7',
        'text-muted': '#7A7570',
        ink: '#2A1F2E',
      },
      fontFamily: {
        display: ['var(--font-sora)', 'sans-serif'],
        sans: ['var(--font-nunito)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
