/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Data-first palette: navy, teal, and blue for trust, clarity, and analytical tone.
        primary: {
          DEFAULT: '#0F172A', // Deep navy — brand, headers, navigation, dark sections
          dark: '#0B1220', // darker navy — hover states and richer contrast regions
        },
        accent: {
          DEFAULT: '#0F766E', // Teal — primary CTA and brand highlights
          dark: '#0B5F5A', // deeper teal — hover states for accents
          light: '#14B8A6', // bright teal — supporting highlights and soft emphasis
        },
        gold: '#93C5FD', // soft blue highlight to complement the navy/teal system
        background: {
          DEFAULT: '#F8FAFC', // clean, bright background for readability
          light: '#EEF6F5', // soft cool neutral for cards and alternating sections
        },
        border: {
          DEFAULT: '#E2E8F0', // cool neutral border color for dividers and subtle separation
        },
        text: {
          DEFAULT: '#1F2937', // strong slate for main text
          muted: '#6B7280',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Open Sans', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
      },
      boxShadow: {
        soft: '0 2px 12px rgba(0, 0, 0, 0.06)',
        'soft-lg': '0 8px 24px rgba(0, 0, 0, 0.08)',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
}
