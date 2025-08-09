document.addEventListener('DOMContentLoaded', function() {
  // Waits for the HTML document to be fully loaded before running the script

  const form = document.getElementById('registration-form');
  // Selects the form element by its ID so we can work with it in JavaScript

  const feedbackDiv = document.getElementById('form-feedback');
  // Selects the feedback division to display validation messages to the user

  form.addEventListener('submit', function(event) {
    // Adds a listener for the form's submit event

    event.preventDefault();
    // Prevents the default form submission so we can validate inputs first

    const username = document.getElementById('username').value.trim();
    // Gets the username input value and removes whitespace

    const email = document.getElementById('email').value.trim();
    // Gets the email input value and removes whitespace

    const password = document.getElementById('password').value.trim();
    // Gets the password input value and removes whitespace

    let isValid = true;
    // Tracks if all validations pass

    const messages = [];
    // Stores any validation error messages

    if (username.length < 3) {
      isValid = false;
      messages.push('Username must be at least 3 characters long.');
      // Checks username length and adds error if too short
    }

    if (!email.includes('@') || !email.includes('.')) {
      isValid = false;
      messages.push('Please enter a valid email address.');
      // Checks for basic email format and adds error if invalid
    }

    if (password.length < 8) {
      isValid = false;
      messages.push('Password must be at least 8 characters long.');
      // Checks password length and adds error if too short
    }

    feedbackDiv.style.display = 'block';
    // Makes the feedback division visible

    if (isValid) {
      feedbackDiv.textContent = 'Registration successful!';
      feedbackDiv.style.color = '#28a745';
      // Shows success message in green if all validations pass
    } else {
      feedbackDiv.innerHTML = messages.join('<br>');
      feedbackDiv.style.color = '#dc3545';
      // Shows error messages in red if any validation fails
    }
  });
});