// --- auth.js ---
document.addEventListener('DOMContentLoaded', () => {
  // If already logged in, redirect to home
  if (localStorage.getItem('luxeToken')) {
    window.location.href = '/';
  }

  // Handle Login
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      if (result.success) {
        localStorage.setItem('luxeToken', result.token);
        localStorage.setItem('luxeUser', JSON.stringify(result.user));
        showToast('Login successful!');
        setTimeout(() => { window.location.href = '/'; }, 1000);
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      showToast('Login failed. Please try again.', 'error');
    }
  });

  // Handle Register
  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      if (result.success) {
        localStorage.setItem('luxeToken', result.token);
        localStorage.setItem('luxeUser', JSON.stringify(result.user));
        showToast('Registration successful!');
        setTimeout(() => { window.location.href = '/'; }, 1000);
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      showToast('Registration failed. Please try again.', 'error');
    }
  });
});

function switchTab(tab) {
  // Update Tabs
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  
  // Update Forms
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.getElementById(`${tab}Form`).classList.add('active');
}
