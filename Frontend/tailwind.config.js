/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#2F1893",
                accent: "#00CBA9",
                overlay: "rgba(0,0,0,0.4)",
            },
            fontFamily: {
                dmSans: ["'DM_Sans'", "sans-serif"],
            },
            spacing: {
                100: "25rem",
            },
        },
    },
    plugins: [],
};
