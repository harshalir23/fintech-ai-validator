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
        background: '#0f1419',
        surface: '#1a1f2e',
        'surface-light': '#242d3d',
      },
      textColor: {
        'text-primary': '#f1f5f9',
        'text-secondary': '#94a3b8',
      },
      borderColor: {
        border: '#334155',
      },
    },
  },
  plugins: [],
}

export default config
