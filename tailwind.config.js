/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './*.hbs',
        './partials/**/*.hbs',
        './assets/js/**/*.js'
    ],
    safelist: [
        'kg-width-wide',
        'kg-width-full',
        '!bg-[#13653f]',
        '!text-white',
        '!bg-white/20'
    ],
    theme: {
        extend: {
            fontFamily: {
                heading: ['var(--gh-font-heading)', 'Sora', 'sans-serif'],
                body: ['var(--gh-font-body)', 'Manrope', 'sans-serif']
            },
            colors: {
                nu: {
                    primary: '#198754',
                    dark: '#13653f',
                    bg: '#f6fdf8',
                    text: '#1a2a22',
                    accent: '#f4b400'
                }
            },
            boxShadow: {
                soft: '0 14px 40px rgba(19, 42, 28, 0.08)'
            },
            keyframes: {
                'awards-marquee': {
                    '0%': {
                        transform: 'translateX(0)'
                    },
                    '100%': {
                        transform: 'translateX(-50%)'
                    }
                }
            },
            animation: {
                'awards-marquee': 'awards-marquee 40s linear infinite'
            }
        }
    },
    plugins: [
        require('@tailwindcss/typography')
    ]
};
