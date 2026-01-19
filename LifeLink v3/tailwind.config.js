module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.{html,js}",
    "./components/**/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary Colors - Medical Trust Blue
        primary: {
          DEFAULT: '#2563EB', // blue-600
          50: '#EFF6FF', // blue-50
          100: '#DBEAFE', // blue-100
          200: '#BFDBFE', // blue-200
          300: '#93C5FD', // blue-300
          400: '#60A5FA', // blue-400
          500: '#3B82F6', // blue-500
          600: '#2563EB', // blue-600
          700: '#1D4ED8', // blue-700
          800: '#1E40AF', // blue-800
          900: '#1E3A8A', // blue-900
          foreground: '#FFFFFF', // white
        },
        // Secondary Colors - Medical Teal
        secondary: {
          DEFAULT: '#0F766E', // teal-700
          50: '#F0FDFA', // teal-50
          100: '#CCFBF1', // teal-100
          200: '#99F6E4', // teal-200
          300: '#5EEAD4', // teal-300
          400: '#2DD4BF', // teal-400
          500: '#14B8A6', // teal-500
          600: '#0D9488', // teal-600
          700: '#0F766E', // teal-700
          800: '#115E59', // teal-800
          900: '#134E4A', // teal-900
          foreground: '#FFFFFF', // white
        },
        // Accent Colors - Emergency Red
        accent: {
          DEFAULT: '#DC2626', // red-600
          50: '#FEF2F2', // red-50
          100: '#FEE2E2', // red-100
          200: '#FECACA', // red-200
          300: '#FCA5A5', // red-300
          400: '#F87171', // red-400
          500: '#EF4444', // red-500
          600: '#DC2626', // red-600
          700: '#B91C1C', // red-700
          800: '#991B1B', // red-800
          900: '#7F1D1D', // red-900
          foreground: '#FFFFFF', // white
        },
        // Success Colors - Medical Green
        success: {
          DEFAULT: '#059669', // emerald-600
          50: '#ECFDF5', // emerald-50
          100: '#D1FAE5', // emerald-100
          200: '#A7F3D0', // emerald-200
          300: '#6EE7B7', // emerald-300
          400: '#34D399', // emerald-400
          500: '#10B981', // emerald-500
          600: '#059669', // emerald-600
          700: '#047857', // emerald-700
          800: '#065F46', // emerald-800
          900: '#064E3B', // emerald-900
          foreground: '#FFFFFF', // white
        },
        // Warning Colors - Medical Caution
        warning: {
          DEFAULT: '#D97706', // amber-600
          50: '#FFFBEB', // amber-50
          100: '#FEF3C7', // amber-100
          200: '#FDE68A', // amber-200
          300: '#FCD34D', // amber-300
          400: '#FBBF24', // amber-400
          500: '#F59E0B', // amber-500
          600: '#D97706', // amber-600
          700: '#B45309', // amber-700
          800: '#92400E', // amber-800
          900: '#78350F', // amber-900
          foreground: '#FFFFFF', // white
        },
        // Achievement Colors - Gamification Purple
        achievement: {
          DEFAULT: '#7C3AED', // violet-600
          50: '#F5F3FF', // violet-50
          100: '#EDE9FE', // violet-100
          200: '#DDD6FE', // violet-200
          300: '#C4B5FD', // violet-300
          400: '#A78BFA', // violet-400
          500: '#8B5CF6', // violet-500
          600: '#7C3AED', // violet-600
          700: '#6D28D9', // violet-700
          800: '#5B21B6', // violet-800
          900: '#4C1D95', // violet-900
          foreground: '#FFFFFF', // white
        },
        // Background & Surface Colors
        background: '#FEFEFE', // warm-white
        surface: {
          DEFAULT: '#F8FAFC', // slate-50
          elevated: '#FFFFFF', // white
        },
        // Text Colors
        text: {
          primary: '#1F2937', // gray-800
          secondary: '#6B7280', // gray-500
          tertiary: '#9CA3AF', // gray-400
        },
        // Border Colors
        border: {
          DEFAULT: 'rgba(148, 163, 184, 0.2)', // slate-400 with opacity
          focus: '#2563EB', // blue-600
        },
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
        caption: ['Nunito Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.4' }],
        'sm': ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.025em' }],
        'base': ['1rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.5' }],
        'xl': ['1.25rem', { lineHeight: '1.4' }],
        '2xl': ['1.5rem', { lineHeight: '1.3' }],
        '3xl': ['1.875rem', { lineHeight: '1.25' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
      },
      spacing: {
        'xs': '0.5rem', // 8px
        'sm': '1rem', // 16px
        'md': '1.5rem', // 24px
        'lg': '2rem', // 32px
        'xl': '2.5rem', // 40px
        '2xl': '5rem', // 80px
        '3xl': '7.5rem', // 120px
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '18px',
        'xl': '24px',
      },
      boxShadow: {
        'sm': '0 2px 4px rgba(15, 23, 42, 0.08)',
        'DEFAULT': '0 4px 6px rgba(15, 23, 42, 0.08)',
        'md': '0 6px 12px rgba(15, 23, 42, 0.12)',
        'lg': '0 12px 24px rgba(15, 23, 42, 0.12)',
        'xl': '0 20px 40px rgba(15, 23, 42, 0.16)',
        '2xl': '0 32px 64px -12px rgba(15, 23, 42, 0.16)',
        'elevation-sm': '0 2px 4px var(--shadow-color)',
        'elevation-md': '0 4px 8px var(--shadow-color-md)',
        'elevation-lg': '0 8px 16px var(--shadow-color-lg)',
        'elevation-xl': '0 16px 32px var(--shadow-color-lg)',
        'elevation-2xl': '0 32px 64px -12px var(--shadow-color-lg)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '350ms',
      },
      transitionTimingFunction: {
        'out': 'cubic-bezier(0, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      zIndex: {
        'base': '0',
        'card': '1',
        'dropdown': '50',
        'navigation': '100',
        'emergency': '150',
        'modal': '200',
        'toast': '300',
      },
      ringWidth: {
        '3': '3px',
      },
      ringOffsetWidth: {
        '3': '3px',
      },
      scale: {
        '97': '0.97',
      },
      maxWidth: {
        'prose': '70ch',
      },
      minHeight: {
        'touch': '48px',
      },
      minWidth: {
        'touch': '48px',
      },
      animation: {
        'fadeIn': 'fadeIn 200ms ease-out',
        'slideUp': 'slideUp 250ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slideDown': 'slideDown 250ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'scaleIn': 'scaleIn 250ms cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
  },
  plugins: [
    require('@tailwindcss/forms')({
      strategy: 'class',
    }),
  ],
}