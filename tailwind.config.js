/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220 6% 8%)',
        surface: 'hsl(220 6% 12%)',
        'surface-light': 'hsl(220 6% 16%)',
        muted: 'hsl(220 4% 65%)',
        primary: 'hsl(0 0% 98%)',
        accent: 'hsl(208 98% 53%)',
        success: 'hsl(142 70% 45%)',
        warning: 'hsl(34 96% 54%)',
        danger: 'hsl(354 70% 54%)',
      },
      borderRadius: {
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0,0%,0%,0.3)',
        'focus': '0 0 0 3px hsla(208,98%,53%,0.5)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}