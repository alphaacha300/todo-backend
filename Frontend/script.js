document.getElementById('signup-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  const payload = { username, email, password };

  try {
    const response = await fetch('http://localhost:3000/api/users/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.ok) {
      // Save token and user ID in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('userId', data.user._id);

      // Redirect to dashboard (or any other page)
      window.location.href = 'index.html'; // Change to your actual route
    } else {
      document.getElementById('message').textContent = data.message || "Error: Could not create account.";
    }

  } catch (error) {
    document.getElementById('message').textContent = "Network error. Please try again.";
  }
});





