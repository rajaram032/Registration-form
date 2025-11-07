document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get input values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");
  const successMessage = document.getElementById("successMessage");

  // Reset error messages
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmPasswordError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Validate name
  if (name === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  // Validate email format (improved regex)
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (email === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email.";
    isValid = false;
  }

  // Validate password
  if (password === "") {
    passwordError.textContent = "Password is required.";
    isValid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  }

  // Confirm password
  if (confirmPassword === "") {
    confirmPasswordError.textContent = "Please confirm your password.";
    isValid = false;
  } else if (password !== confirmPassword) {
    confirmPasswordError.textContent = "Passwords do not match.";
    isValid = false;
  }

  // Show success message if valid
  if (isValid) {
    successMessage.textContent = "Registration successful!";
    document.getElementById("registrationForm").reset();
  }
});

// Event listeners to remove error messages when user starts typing
document.getElementById("name").addEventListener("input", function () {
  document.getElementById("nameError").textContent = "";
});
document.getElementById("email").addEventListener("input", function () {
  document.getElementById("emailError").textContent = "";
});
document.getElementById("password").addEventListener("input", function () {
  document.getElementById("passwordError").textContent = "";
});
document.getElementById("confirmPassword").addEventListener("input", function () {
  document.getElementById("confirmPasswordError").textContent = "";
});
