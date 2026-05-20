import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#06060E',
          surface: '#0C0C1A',
          card: '#101020',
          raised: '#14142A',
        },
        border: {
          DEFAULT: '#1E1E3A',
          bright: '#2D2D5C',
          glow: 'rgba(0,229,213,0.3)',
        },
        cyan: {
          DEFAULT: '#00E5D5',
          dim: '#00B8AB',
          glow: 'rgba(0,229,213,0.15)',
        },
        pink: {
          DEFAULT: '#FF2D78',
          dim: '#CC2462',
          glow: 'rgba(255,45,120,0.15)',
        },
        gold: {
          DEFAULT: '#F5A623',
          dim: '#C48519',
        },
        text: {
          primary: '#F0F0FF',
          secondary: '#8080A8',
          muted: '#4A4A72',
          inverse: '#06060E',
        },
      },
      fontFamily: {
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        body: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%231E1E3A' fill-opacity='0.4'%3E%3Cpath d='M0 0h1v40H0zm39 0h1v40h-1zM0 0v1h40V0zm0 39v1h40v-1z'/%3E%3C/g%3E%3C/svg%3E\")",
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
        'radial-cyan': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,229,213,0.15) 0%, transparent 60%)',
        'radial-pink': 'radial-gradient(ellipse 80% 50% at 50% 120%, rgba(255,45,120,0.1) 0%, transparent 60%)',
      },
      boxShadow: {
        'cyan-glow': '0 0 30px rgba(0,229,213,0.2)',
        'pink-glow': '0 0 30px rgba(255,45,120,0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px rgba(0,229,213,0.1)' },
          to: { boxShadow: '0 0 40px rgba(0,229,213,0.3)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
