document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  const payload = { email, password };

  try {
    const response = await fetch('http://localhost:3000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.ok) {
      // Store token and userId in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('userId', data.user._id);

      // Redirect to dashboard
      window.location.href = 'index.html';
    } else {
      document.getElementById('message').textContent = data.message || "Invalid login credentials.";
    }

  } catch (error) {
    document.getElementById('message').textContent = "Network error. Please try again.";
  }
});