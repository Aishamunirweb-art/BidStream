/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // ─── BidStream Design Tokens ──────────────────────────────────────────

      colors: {
        // Primary – Navigation / Trust
        primary: {
          100: '#E8ECF7',
          600: '#2D3F6B',
          700: '#1E2A4A',
          900: '#0B1120',
        },

        // Secondary Blue
        secondary: {
          100: '#DBEAFE',
          500: '#3B82F6',
          600: '#2563EB',
        },

        // Accent Gold
        accent: {
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
        },

        // Semantic
        success: '#16A34A',
        warning: '#F59E0B',
        danger:  '#DC2626',

        // Neutral – uses Tailwind's built-in gray scale (50–900) via defaults.
        // Reference as: text-gray-500, bg-gray-100, border-gray-200, etc.
      },

      // ─── Typography ───────────────────────────────────────────────────────
      fontFamily: {
        // Base sans-serif stack
        sans:    ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Semantic aliases – all resolve to Inter
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },

      // ─── Border Radius ────────────────────────────────────────────────────
      borderRadius: {
        sm:  '0.25rem',   //  4px
        md:  '0.375rem',  //  6px
        lg:  '0.5rem',    //  8px
        xl:  '0.75rem',   // 12px
        '2xl': '1rem',    // 16px
      },

      // ─── Shadow System ────────────────────────────────────────────────────
      boxShadow: {
        'card':     '0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        'dropdown': '0 4px 6px -1px rgb(0 0 0 / 0.10), 0 2px 4px -2px rgb(0 0 0 / 0.08)',
        'modal':    '0 20px 25px -5px rgb(0 0 0 / 0.12), 0 8px 10px -6px rgb(0 0 0 / 0.08)',
      },

      // ─── Spacing Tokens ───────────────────────────────────────────────────
      spacing: {
        // Container horizontal padding
        'container-x': '1.5rem',    // 24px — mobile
        'container-x-md': '2rem',   // 32px — tablet
        'container-x-lg': '4rem',   // 64px — desktop

        // Section vertical spacing
        'section-y-sm': '3rem',     // 48px
        'section-y':    '5rem',     // 80px
        'section-y-lg': '7.5rem',   // 120px

        // Page vertical padding (top/bottom chrome clearance)
        'page-y': '2rem',           // 32px
      },
    },
  },
  plugins: [],
};
