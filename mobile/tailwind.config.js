/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#1E3A8A", // Deep Cobalt Blue
                accent: "#E76F51", // Terracotta/Sunset Orange
                background: "#FDF6E3", // Aged Cream/Parchment
                text: "#2D3436", // Charcoal
            },
            fontFamily: {
                display: ["BebasNeue_400Regular"],
                body: ["Montserrat_400Regular"],
            },
        },
    },
    plugins: [],
}
