/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
	presets: [require('nativewind/preset')],
	theme: {
		extend: {
			colors: {
				dark: {
					50: '#f8f9fa',
					100: '#e9ecef',
					200: '#dee2e6',
					300: '#ced4da',
					400: '#adb5bd',
					500: '#6c757d',
					600: '#495057',
					700: '#343a40',
					800: '#212529',
					900: '#1a1d2d',
					950: '#0d0f1a',
				},
				primary: {
					400: '#818cf8',
					500: '#6366f1',
					600: '#4f46e5',
					700: '#4338ca',
				},
				secondary: {
					400: '#f472b6',
					500: '#ec4899',
					600: '#db2777',
					700: '#be185d',
				},
			},
			backgroundImage: {
				'gradient-primary': 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
				'gradient-secondary':
					'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
			},
		},
	},
	plugins: [],
};
