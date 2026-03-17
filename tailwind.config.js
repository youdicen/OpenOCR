/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'moss': '#2E4036',
        'clay': '#CC5833',
        'cream': '#F2F0E9',
        'charcoal': '#1A1A1A',
      },
      fontFamily: {
        'sans-title': ['"Plus Jakarta Sans"', 'sans-serif'],
        'sans-body': ['Outfit', 'sans-serif'],
        'serif-drama': ['"Cormorant Garamond"', 'serif'],
        'mono-data': ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      scale: {
        '103': '1.03',
      }
    },
  },
  plugins: [],
}
