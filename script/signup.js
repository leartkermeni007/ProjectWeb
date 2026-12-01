const signupForm = document.querySelector("#signup-form");
const signupPassword = document.querySelector("#signup-password");
const confirmPassword = document.querySelector("#confirm-password");
const signupMessage = document.querySelector("#signup-message");

function validatePasswordMatch() {
  confirmPassword.setCustomValidity(
    confirmPassword.value === signupPassword.value ? "" : "Passwords do not match."
  );
}

signupPassword.addEventListener("input", validatePasswordMatch);
confirmPassword.addEventListener("input", validatePasswordMatch);

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signupMessage.textContent = "Account registration is not connected yet.";
});
