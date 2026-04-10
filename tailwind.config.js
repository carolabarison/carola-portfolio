/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#1a1a1a',
        canvas: '#f7f5f0',
        accent: '#c9a84c',
        muted: '#8a8278'
      },
      transitionDuration: {
        400: '400ms'
      }
    }
  },
  plugins: []
};
