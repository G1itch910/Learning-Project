import { text } from "@sveltejs/kit";

// change text on page load 
let count = 0;
const apiUrl = "https://official-joke-api.appspot.com/random_joke";
export async function load({ params }) {
	return {
		silly: 'You are within the ' + params.number + ' file'
	};
}
export const actions= {
	ipleaker: async (event) => {
		// fetch(apiUrl) // fetch like a good boy
		// .then(response => {
		// 	return response.json();
		// })
		fetch(apiUrl)
			.then(response => {
				// Check if the request was successful (status code 200-299)
				if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
				}
				// Parse the response body as JSON
				return response.json();
			})
			.then(data => {
				// Handle the retrieved data
				console.log('Data received:', data);
				return {
					text: "this is a joke" + data
				};
				// You can then use 'data' to update your UI or perform other actions
			})
			.catch(error => {
				// Handle any errors that occurred during the fetch operation
				console.error('Error fetching data:', error);
			});
	},
	normaltext: async (event) => {
		count += 1;
		return {data: "im sending your IP adress to Owen Joseph Schmidt (you aren\'t going to see the light of day again) " + " also, this button has been pressed " + count + " times!"}
	}
}