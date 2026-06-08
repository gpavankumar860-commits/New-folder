const form = document.getElementById('loginForm');
const messageEl = document.getElementById('message');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!email || !password) {
    showMessage('Please enter both email and password.', 'error');
    return;
  }

  if (!validateEmail(email)) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }

  if (password.length < 6) {
    showMessage('Password must be at least 6 characters long.', 'error');
    return;
  }

  showMessage('Login successful! Welcome back.', 'success');
  form.reset();
});

function validateEmail(value) {
  return /^\S+@\S+\.\S+$/.test(value);
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}
