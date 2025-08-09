// Define an asynchronous function to fetch and display user data
async function fetchUserData() {
  // API endpoint URL for fetching user data
  const apiUrl = 'https://jsonplaceholder.typicode.com/users';

  // Select the container where the user data will be displayed
  const dataContainer = document.getElementById('api-data');

  try {
    // Fetch data from the API asynchronously
    const response = await fetch(apiUrl);

    // Convert the response to JSON format
    const users = await response.json();

    // Clear any existing content (e.g., loading message)
    dataContainer.innerHTML = '';

    // Create a <ul> element to hold the user names
    const userList = document.createElement('ul');

    // Loop through each user and create a list item for their name
    users.forEach(function(user) {
      const li = document.createElement('li');
      li.textContent = user.name;
      userList.appendChild(li);
    });

    // Append the list of users to the data container
    dataContainer.appendChild(userList);

  } catch (error) {
    // If an error occurs, clear the container and show an error message
    dataContainer.innerHTML = '';
    dataContainer.textContent = 'Failed to load user data.';
  }
}

// Run fetchUserData when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', fetchUserData);