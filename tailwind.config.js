import plugin from 'tailwindcss/plugin'
import { colors, darkVariables, lightVariables, textColors } from './src/theme/palette.js'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'btn-primary',
    'btn-secondary',
    'input-field',
    'card',
    'arabic-numerals',
    'sr-only',
    // Landing-only classes
    'landing-btn-primary',
    'landing-btn-secondary',
    'landing-card',
    'container-app',
    'section-eyebrow',
    'section-title',
    'no-scrollbar',
    // Safelist for dynamic classes
    { pattern: /grid-cols-\d/ },
    { pattern: /gap-\d/ },
    { pattern: /p[xy]?-\d/ },
    { pattern: /text-\w+-\d+/ },
  ],
  theme: {
    // Only the Sevof palette exists here: Tailwind's default hues are left out on purpose,
    // so a stray `bg-blue-500` produces nothing. Add colours in src/theme/palette.js.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      black: '#000000',
      white: '#FFFFFF',
      ...colors,
    },
    textColor: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      black: '#000000',
      white: '#FFFFFF',
      ...textColors,
    },
    extend: {
      fontFamily: {
        sans: ['Archivo Variable', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        arabic: ['Vazirmatn', 'system-ui', '-apple-system', 'Segoe UI', 'Tahoma', 'sans-serif'],
        'iransans': ['iransans', 'sans-serif'],
        'iran': ['iransans', 'sans-serif'],
        'peyda': ['Peyda', 'iransans', 'sans-serif'],
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        // RTL-friendly breakpoints
        'mobile': '375px',
        'tablet': '768px',
        'desktop': '1024px',
        'wide': '1440px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      fontSize: {
        'xs': ['0.8125rem', { lineHeight: '1.125rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      // Neutral shadows: a resting card, and anything that floats above the page.
      boxShadow: {
        card: "var(--shadow-card)",
        soft: "var(--shadow-card)",
        float: "var(--shadow-float)",
      },
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      // --- end additions ---
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-soft': 'pulseSoft 2s infinite',
        'shimmer': 'shimmer 2s infinite',
        // Added for Landing
        'float-slow': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        // Added for Landing
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [
    plugin(({ addBase }) =>
      addBase({
        // `.theme-dark` / `.theme-light` pin one part of a page to a mode.
        ':root, .theme-light, :root:not([data-theme="dark"]) .home-window': { ...lightVariables, 'color-scheme': 'light' },
        ':root[data-theme="dark"], .theme-dark': { ...darkVariables, 'color-scheme': 'dark' },
      }),
    ),
  ],
}
