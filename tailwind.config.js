/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'brand-pearl': '#FDFCFB',
        'brand-blush': '#E8DFD8',
        'brand-espresso': '#3A2D27',
        'brand-caramel': '#CFA886',
        'brand-cream': '#F5EFEB',
        'ira-white': '#FDFCFB',
        'ira-gold': '#CFA886',
        'ira-graphite': '#3A2D27',
        'ira-mist': '#F5EFEB',
      },
    },
  },
  plugins: [],
};
