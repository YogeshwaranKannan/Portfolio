export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: 'var(--bg)', fg: 'var(--fg)', muted: 'var(--muted)', accent: 'var(--accent)', violet: 'var(--violet)' },
      fontFamily: { display: ['"Space Grotesk"', 'sans-serif'], mono: ['"JetBrains Mono"', 'monospace'] }
    }
  },
  plugins: []
}
