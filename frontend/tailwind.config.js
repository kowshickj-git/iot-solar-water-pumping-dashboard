/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Futuristic dark theme
        'cyber': {
          'dark': '#0a0a1a',
          'darker': '#050510',
          'panel': '#12122a',
          'border': '#1a1a3e',
        },
        // Neon accents
        'neon': {
          'blue': '#00d4ff',
          'green': '#00ff88',
          'purple': '#8b5cf6',
          'pink': '#ff006e',
          'orange': '#ff8c00',
        },
        // Status colors
        'status': {
          'optimal': '#00ff88',
          'normal': '#00d4ff',
          'warning': '#ffaa00',
          'critical': '#ff4444',
        },
      },
      fontFamily: {
        'tech': ['Rajdhani', 'Orbitron', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 212, 255, 0.3)',
        'neon-green': '0 0 20px rgba(0, 255, 136, 0.3)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
      },
      backdropBlur: {
        'glass': '10px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 212, 255, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
