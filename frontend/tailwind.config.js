/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1F3A2E',
          light: '#2C4F3D',
          dark: '#12261C',
        },
        saffron: {
          DEFAULT: '#E8A33D',
          light: '#F2C171',
          dark: '#C4831F',
        },
        berbere: {
          DEFAULT: '#C1432A',
          light: '#DA5C3F',
        },
        ivory: '#FBF6EC',
        sage: '#6B8F71',
        ink: '#141310',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        body: ['var(--font-work-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        tibeb:
          'repeating-linear-gradient(45deg, var(--tibeb-a) 0, var(--tibeb-a) 6px, var(--tibeb-b) 6px, var(--tibeb-b) 12px)',
      },
    },
  },
  plugins: [],
};
