/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        sm: '1.5rem',
        md: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
    },

    extend: {
      /*
      |--------------------------------------------------------------------------
      | BidStream Design Tokens
      |--------------------------------------------------------------------------
      */

      colors: {
        primary: {
          100: '#E8ECF7',
          600: '#2D3F6B',
          700: '#1E2A4A',
          900: '#0B1120',
        },

        secondary: {
          100: '#DBEAFE',
          500: '#3B82F6',
          600: '#2563EB',
        },

        accent: {
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
        },

        success: '#16A34A',
        warning: '#F59E0B',
        danger: '#DC2626',
      },

      /*
      |--------------------------------------------------------------------------
      | Typography
      |--------------------------------------------------------------------------
      */

      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },

      /*
      |--------------------------------------------------------------------------
      | Border Radius
      |--------------------------------------------------------------------------
      */

      borderRadius: {
        sm: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
      },

      /*
      |--------------------------------------------------------------------------
      | Shadows
      |--------------------------------------------------------------------------
      */

      boxShadow: {
        card:
          '0 1px 3px rgb(0 0 0 / 0.08), 0 1px 2px rgb(0 0 0 / 0.06)',

        dropdown:
          '0 10px 15px rgb(0 0 0 / 0.10), 0 4px 6px rgb(0 0 0 / 0.06)',

        modal:
          '0 25px 50px rgb(0 0 0 / 0.15)',
      },

      /*
      |--------------------------------------------------------------------------
      | Spacing Tokens
      |--------------------------------------------------------------------------
      */

      spacing: {
        'container-x': '1.5rem',

        'section-sm': '3rem',
        section: '5rem',
        'section-lg': '7.5rem',

        page: '2rem',
      },

      /*
      |--------------------------------------------------------------------------
      | Animation
      |--------------------------------------------------------------------------
      */

      transitionDuration: {
        DEFAULT: '150ms',
      },
    },
  },

  plugins: [],
};
