/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3211d4',
        'primary-light': '#5b3cf5',

        'background-light': '#f6f6f8',
        'background-dark': '#131022',
        'surface-dark': '#1c1833',

        glass: 'rgba(255, 255, 255, 0.05)',
        'glass-border': 'rgba(255, 255, 255, 0.10)',
        'glass-bg': 'rgba(20, 17, 34, 0.70)',

        // Dash-specific accents
        'hud-teal': '#0bda6c',
        'hud-dark': '#1a162e',

        'accent-alert': '#ff2a2a',
        'accent-warning': '#ffae00',
        'accent-success': '#00ff9d',

        'alert-red': '#FF3333',
        'alert-bg': '#3c0d0d',
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Noto Sans', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern':
          'linear-gradient(rgba(50, 17, 212, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(50, 17, 212, 0.05) 1px, transparent 1px)',
        'hud-grid-pattern':
          'linear-gradient(to right, #292348 1px, transparent 1px), linear-gradient(to bottom, #292348 1px, transparent 1px)',
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(50, 17, 212, 0.30)',
        'glow-alert': '0 0 15px rgba(255, 42, 42, 0.30)',
        'neon-red': '0 0 10px rgba(255, 51, 51, 0.30), 0 0 20px rgba(255, 51, 51, 0.20)',
        'neon-blue': '0 0 10px rgba(50, 17, 212, 0.30), 0 0 20px rgba(50, 17, 212, 0.20)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'pulse-glow': 'pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(11, 218, 108, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(11, 218, 108, 0.5)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
