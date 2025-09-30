/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        colors: {
            brown: '#4F200D',
            orange: '#FF9A00',
            yellow: '#FFD93D',
            whiteish: '#F6F1E9',
        },

        fontFamily: {
            sans: ['system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
        },
        extend: {},
    },
    plugins: [],
}
