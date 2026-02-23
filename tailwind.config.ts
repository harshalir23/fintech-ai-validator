import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f1419',
        surface: '#1a1f2e',
        'surface-light': '#242d3d',
        border: '#334155',
        'text-primary': '#f1f5f9',
        'text-secondary': '#94a3b8',
        accent: '#0ea5e9',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      backgroundColor: {
        DEFAULT: '#0f1419',
      },
      textColor: {
        DEFAULT: '#f1f5f9',
      },
    },
  },
  plugins: [],
}

export default config
