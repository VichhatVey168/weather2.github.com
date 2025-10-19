const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

// Toggle password visibility
togglePassword.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  togglePassword.textContent = type === "password" ? "👁️" : "🙈";
});

// Handle login form submission
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = passwordInput.value.trim();

  // Dummy login credentials
  const validUsername = "admin";
  const validPassword = "1234";

  if (username === validUsername && password === validPassword) {
    // ✅ Store user info in localStorage
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);

    message.style.color = "green";
    message.textContent = "Login successful! Redirecting...";

    // Redirect to dashboard after 1 second
    setTimeout(() => {
      window.location.href = "dashboard.html";
      window.location.href = "Weather-Display.html";
    }, 1000);
  } else {
    message.style.color = "red";
    message.textContent = "Invalid username or password!";
  }
});
