import { findUserByEmail } from "./store";

const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginButton = document.getElementById('login-btn');

function showError(inputEl, errorEl, message) {
  inputEl.classList.add('input-error');
  errorEl.textContent = message;
}

function clearError(inputEl, errorEl) {
  inputEl.classList.remove('input-error');
  errorEl.textContent = '';
}

loginButton.addEventListener('click', () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  const emailError = document.getElementById('email-error');
  const passwordError = document.getElementById('password-error');

  let valid = true;

  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);

  if (!email) {
    showError(emailInput, emailError, "This field can't be empty");
    valid = false;
  }

  if (!password) {
    showError(passwordInput, passwordError, "This field can't be empty");
    valid = false;
  }

  if (!valid) return;

  const user = findUserByEmail(email);

  if (!user) {
    showError(emailInput, emailError, 'Email not found');
    return;
  }

  if (user.password !== password) {
    showError(passwordInput, passwordError, 'Incorrect password');
    return;
  }

  //login berhasil
  const card = document.querySelector('.auth-card')
  const banner = document.createElement('div')
  banner.className = 'success-banner'
  banner.textContent = `Welcome back, ${user.name}!`
  card.prepend(banner)
  loginButton.disabled = true
})