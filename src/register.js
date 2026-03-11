import { getUsers, addUser, findUserByEmail } from './store.js'

const registerBtn = document.getElementById('register-btn')

function showError(inputEl, errorId, message) {
  if (inputEl) inputEl.classList.add('input-error')
  document.getElementById(errorId).textContent = message
}

function clearError(inputEl, errorId) {
  if (inputEl) inputEl.classList.remove('input-error')
  document.getElementById(errorId).textContent = ''
}

function validatePassword(password) {
  const minLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasSymbol = /[^a-zA-Z0-9]/.test(password)
  return minLength && hasUppercase && hasSymbol
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.endsWith('.com')
}

registerBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value.trim()
  const email = document.getElementById('email').value.trim()
  const password = document.getElementById('password').value
  const retypePassword = document.getElementById('retype-password').value
  const agree = document.getElementById('agree').checked

  // clear semua error
  clearError(document.getElementById('name'), 'name-error')
  clearError(document.getElementById('email'), 'email-error')
  clearError(document.getElementById('password'), 'password-error')
  clearError(document.getElementById('retype-password'), 'retype-error')
  document.getElementById('agree-error').textContent = ''

  let valid = true

  if (!name) {
    showError(document.getElementById('name'), 'name-error', "This field can't be empty")
    valid = false
  }

 if (!email) {
    showError(document.getElementById('email'), 'email-error', "This field can't be empty")
    valid = false
  } else if (!validateEmail(email)) {
    showError(document.getElementById('email'), 'email-error', 'Enter a valid email (e.g. user@gmail.com)')
    valid = false
  }

  if (!password) {
    showError(document.getElementById('password'), 'password-error', "This field can't be empty")
    valid = false
  } else if (!validatePassword(password)) {
    showError(document.getElementById('password'), 'password-error',
      'Min 8 characters, 1 uppercase, and 1 symbol required')
    valid = false
  }

  if (!retypePassword) {
    showError(document.getElementById('retype-password'), 'retype-error', "This field can't be empty")
    valid = false
  } else if (password !== retypePassword) {
    showError(document.getElementById('retype-password'), 'retype-error', 'Passwords do not match')
    valid = false
  }

  if (!agree) {
    document.getElementById('agree-error').textContent = "This field can't be empty";
    valid = false;
  }

  if (!valid) return

  const existingUser = findUserByEmail(email)
  if (existingUser) {
    showError(document.getElementById('email'), 'email-error', 'Email already registered')
    return
  }

  // simpen user baru ke array
  const newUser = { name, email, password }
  addUser(newUser)

  // navigasi ke login page
  window.location.href = '/index.html'
})