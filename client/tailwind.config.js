/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          primary: '#00D1FF',
          secondary: '#7000FF',
          accent: '#FF00E5',
          dark: '#0A0A0A',
          glass: 'rgba(255, 255, 255, 0.05)',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 209, 255, 0.2), 0 0 10px rgba(0, 209, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 209, 255, 0.6), 0 0 40px rgba(0, 209, 255, 0.4)' },
        }
      }
    },
  },
  plugins: [],
}
