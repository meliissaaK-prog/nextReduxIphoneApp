/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontSize: {
        '72': '72px',
        '60': '60px',
        '30': '30px',
      },
      width: {
        '260': '260px',
      },
      height: {
        '56': '56px',
      },
    },
  },
  plugins: [],
}
