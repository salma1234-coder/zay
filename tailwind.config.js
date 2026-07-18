/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./*.html",
        "./node_modules/flowbite/**/*.js"
    ],
    plugins: [
        require('flowbite/plugin')
    ],
}
