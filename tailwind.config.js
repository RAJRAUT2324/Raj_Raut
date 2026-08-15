/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        background: '#0a0a0a',
        foreground: '#f3f4f6',
        muted: '#1f2937',
        accent: '#3b82f6',
      },
    },
  },
  plugins: [],
}
