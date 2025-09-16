/**** Tailwind Config ****/
export default {
	content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
	theme: {
		extend: {
			colors: {
				brandGreen: '#2ecc71',
				brandOrange: '#e67e22',
			},
			borderRadius: {
				xl: '1rem',
			},
			boxShadow: {
				soft: '0 10px 25px rgba(0,0,0,0.06)',
			},
		},
	},
	plugins: [],
}; 