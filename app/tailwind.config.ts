/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        success: '#047857', 'on-success': '#FFFFFF', 'success-container': '#D1FAE5', 'on-success-container': '#065F46',
        'accent-sun': '#FACC15', 'on-accent-sun': '#422006',
        'light-primary': '#0037B0', 'light-on-primary': '#FFFFFF', 'light-primary-container': '#1D4ED8', 'light-on-primary-container': '#CAD3FF',
        'light-secondary': '#9D4300', 'light-on-secondary': '#FFFFFF', 'light-secondary-container': '#FF6B2C', 'light-on-secondary-container': '#431400',
        'light-tertiary': '#7F2500', 'light-on-tertiary': '#FFFFFF', 'light-tertiary-container': '#A73400', 'light-on-tertiary-container': '#FFC9B7',
        'light-error': '#BA1A1A', 'light-on-error': '#FFFFFF', 'light-error-container': '#FFDAD6', 'light-on-error-container': '#93000A',
        'light-background': '#EEF2FF', 'light-on-background': '#191C1E', 'light-surface': '#EEF2FF', 'light-surface-dim': '#D8DADC',
        'light-surface-bright': '#F7F9FB', 'light-surface-container-lowest': '#FFFFFF', 'light-surface-container-low': '#E0E7FF',
        'light-surface-container': '#ECEEF0', 'light-surface-container-high': '#E6E8EA', 'light-surface-container-highest': '#E0E3E5',
        'light-on-surface': '#191C1E', 'light-surface-variant': '#E0E1F4', 'light-on-surface-variant': '#434655',
        'light-outline': '#747686', 'light-outline-variant': '#C4C5D7', 'dark-primary': '#B7C4FF', 'dark-on-primary': '#002682',
      },
      borderRadius: { sm: '6px', DEFAULT: '10px', md: '12px', lg: '16px', xl: '24px', full: '9999px' },
      spacing: { 'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px', 'gutter-lg': '24px', 'gutter-xl': '32px', section: '48px', 'page-margin': '24px' },
      fontFamily: { display: ['"Instrument Sans"', 'sans-serif'], headline: ['"Instrument Sans"', 'sans-serif'], title: ['"Instrument Sans"', 'sans-serif'], body: ['Alata', 'sans-serif'], label: ['"Instrument Sans"', 'sans-serif'], mono: ['"Source Code Pro"', 'monospace'] },
      fontSize: {
        'display-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-lg-mobile': ['30px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '700' }], 'headline-md': ['22px', { lineHeight: '30px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'title-lg': ['18px', { lineHeight: '26px', fontWeight: '600' }], 'title-md': ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '26px' }], 'body-md': ['15px', { lineHeight: '22px' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }], 'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '500' }], 'mono-md': ['15px', { lineHeight: '22px', fontWeight: '500' }],
      },
      transitionDuration: { 'state-change': '120ms', 'surface-enter': '240ms', 'surface-exit': '150ms' },
      transitionTimingFunction: { 'state-change': 'cubic-bezier(0.2, 0, 0, 1)', 'surface-enter': 'cubic-bezier(0.16, 1, 0.3, 1)', 'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)' },
      keyframes: {
        optionPop: { '0%,100%': { transform: 'scale(1)' }, '45%': { transform: 'scale(1.04)' } },
        wrongShake: { '0%,100%': { transform: 'translateX(0)' }, '20%': { transform: 'translateX(-6px)' }, '45%': { transform: 'translateX(5px)' }, '70%': { transform: 'translateX(-3px)' } },
        waveBar: { '0%,100%': { transform: 'scaleY(.4)' }, '50%': { transform: 'scaleY(1)' } },
      },
      animation: { 'option-pop': 'optionPop 220ms cubic-bezier(0.34,1.56,0.64,1)', 'wrong-shake': 'wrongShake 320ms cubic-bezier(0.36,0.07,0.19,0.97)', 'wave-bar': 'waveBar 550ms ease-in-out infinite' },
    },
  },
  plugins: [],
}
