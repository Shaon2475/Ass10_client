module.exports = { content: ['./app/**/*.js', './components/**/*.js'],
  theme: { extend: { fontFamily: { sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'] } } },
  plugins: [require('daisyui')],
  daisyui: { logs: false, themes: [{ pixelmart: { primary: '#0d9488', 'primary-content': '#ffffff', secondary: '#10b981', accent: '#f59e0b', neutral: '#1e293b', 'base-100': '#ffffff' } }] } };
