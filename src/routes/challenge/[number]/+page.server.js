// change text on page load 

export function load({ params }) {
	return {
		silly: 'You are within the ' + params.number + ' file'
	};
}