/** @type {import('tailwindcss').Config} */

module.exports = {
    mode: 'jit',
    darkMode: 'selector',
    content: [
        './src/**/*.{js,ts,jsx,tsx,css}',
        './node_modules/loglines-component/**/*.{js,mjs,ts,jsx,tsx,css}',
    ],

    safelist: [
        {
            pattern: /h-\[\d+px\]/, // match h-[20px], h-[40px], dll
        },
    ],
    theme: {
        screens: {
            mobile: { max: '575px' },
            sm: { max: '767px' },
            md: { min: '768px' },
            lg: { min: '1024px' },
            xl: { min: '1280px' },
            '2xl': { min: '1536px' },
            '2k': { min: '2048px' },
            '3k': { min: '2880px' },
            '4k': { min: '3840px' },
        },
        extend: {
            height: {
                inherit: 'inherit',
                chart: 'calc((100vh - 73px - 4rem) / 2)',
            },
            ringWidth: {
                0.5: '0.5px',
            },
            animation: {
                'slide-in': 'slide-in 0.5s',
                'slide-out': 'slide-out 0.5s',
                'fade-in': 'fadeIn 0.2s ease-in-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
            },
            borderRadius: {
                'logistical-radius-2': '2px',
                'logistical-radius': '5px',
            },
            backgroundImage: {},
            maxWidth: {
                90: '90%',
            },
            width: {
                emailWidth: '510px',
                nameWidth: '335px',
                btnIconWidth: '40px',
                btnSmallWidth: '120px',
                btnRegularWidth: '180px',
                btnLongWidth: '220px',
                'sidebar-xl': '300px',
                inputSmall: '100px',
                inputMedium: '180px',
                inputLarge: '250px',
                inputExtraLarge: '400px',
            },
            boxShadow: {
                'btn-shadow-blue-light':
                    '0px 0px 0px 4px rgba(0, 174, 239, 0.2)',
                'btn-shadow-blue-dark':
                    '0px 0px 0px 4px rgba(0, 174, 239, 0.4)',
            },
            boxShadowColor: {},
            padding: {
                'small-x': '10px',
                'small-y': '12px',
            },
            margin: {
                'small-x': '10px',
                'small-y': '12px',
            },
            fontSize: {
                'size-XS': '10px',
                'size-S': '12px',
                'size-M': '14px',
                'size-MS': '16px',
                'size-L': '18px',
                'size-XL': '24px',
                'size-2K': '28px',
                'size-3K': '34px',
                'size-4K': '44px',
            },
        },
        fontFamily: {
            bahnschrift: ['Bahnschrift'],
        },
        opacity: {
            25: '0.25',
            50: '0.5',
            75: '0.75',
            90: '0.9',
        },
    },
}
