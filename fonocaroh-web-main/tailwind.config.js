/** @type {import('tailwindcss').Config} */
module.exports = {
  safelist: [
    'from-purple-700', 'via-purple-600', 'to-pink-600',
    'from-amber-600', 'via-orange-500', 'to-red-500',
    'from-blue-700', 'via-blue-600', 'to-cyan-500',
    'from-teal-600', 'via-emerald-500', 'to-green-500',
    'from-rose-600', 'via-pink-500', 'to-fuchsia-500',
    'from-indigo-700', 'via-violet-600', 'to-purple-500',
    'from-slate-700', 'via-slate-600', 'to-gray-500',
    'from-cyan-600', 'via-sky-500', 'to-blue-500',
  ],
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./composables/**/*.{js,ts}",
    "./utils/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
    "./app/**/*.{js,vue,ts}"
  ],
  theme: {
    extend: {
      colors: {
        // High-End Rehab Palette (Parálisis Facial)
        'rehab-purple': {
          50: '#faf5fc',
          100: '#f4e9f8',
          200: '#ebd5f2',
          300: '#dbb3e8',
          400: '#c585d9',
          500: '#a958c5',
          600: '#8f3aa8',
          700: '#78118B', // Primary - Morado Profundo
          800: '#642876',
          900: '#532361',
        },
        'rehab-magenta': {
          50: '#fff0f7',
          100: '#ffe3f1',
          200: '#ffc6e4',
          300: '#ff99cd',
          400: '#ff5aa8',
          500: '#F51E7C', // CTA - Magenta Vibrante
          600: '#e5006a',
          700: '#c70058',
          800: '#a50049',
          900: '#8a003f',
        },
        // B2B Professional Palette
        'deep-blue': {
          50: '#f0f7fc',
          100: '#daeaf7',
          200: '#b9d7f1',
          300: '#8abee7',
          400: '#549fdb',
          500: '#3284ca',
          600: '#1f67ab',
          700: '#1a538b',
          800: '#0f4c81', // Primary
          900: '#153e64',
        },
        'teal': {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488', // Accent
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        'plum': {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed', // Accent Premium
          800: '#6b21a8',
          900: '#581c87',
        },
        // Legacy pink/purple for backwards compatibility (will phase out)
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont'],
        montserrat: ['Montserrat', 'ui-sans-serif', 'system-ui'],
        'open-sans': ['Open Sans', 'ui-sans-serif', 'system-ui'],
        'space-grotesk': ['Space Grotesk', 'ui-sans-serif', 'system-ui'],
        'space-mono': ['Space Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        'tighter-2': '-0.03em',
        'tighter-1': '-0.02em',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-up-fast': 'slideUp 0.3s ease-out',
        'reveal': 'reveal 0.6s ease-out forwards',
        'count-up': 'countUp 1.2s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}