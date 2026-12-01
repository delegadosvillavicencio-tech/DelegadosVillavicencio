/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.js'],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { navy: '#063b82', blue: '#0d5bd7', ink: '#10244a', muted: '#66738a', bg: '#f4f7fb', green: '#16834b', red: '#d63b35', orange: '#e88912', purple: '#6e43c4', line: '#e2e8f0' }, boxShadow: { app: '0 10px 28px rgba(14,47,91,.08)' }, fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'] } } },
  plugins: []
};
