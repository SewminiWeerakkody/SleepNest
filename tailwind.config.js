/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#6C63FF',
        safe: '#2ECC71',
        warning: '#FFB347',
        danger: '#FF6B6B',
        teal: '#4ECDC4',
        'bg-main': '#F8F9FE',
        'card-bg': '#FFFFFF',
        'text-primary': '#2D3436',
        'text-secondary': '#636E72',
        'night-bg': '#0F0F23',
        'night-card': '#1A1A2E',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        btn: '10px',
        badge: '24px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 16px rgba(108,99,255,0.15)',
      },
    },
  },
  plugins: [],
}
