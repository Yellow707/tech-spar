import { api, setToken, clearToken } from './api.js';

const status = (message) => {
  const el = document.getElementById('auth-status');
  if (el) el.textContent = message;
};

export const bindAuth = () => {
  const registerBtn = document.getElementById('register');
  const loginBtn = document.getElementById('login');
  const logoutBtn = document.getElementById('logout');

  registerBtn?.addEventListener('click', async () => {
    try {
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const { token, user } = await api.auth.register({ email, password });
      setToken(token);
      status(`Registered: ${user.email}`);
    } catch (error) {
      status(error.message);
    }
  });

  loginBtn?.addEventListener('click', async () => {
    try {
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const { token, user } = await api.auth.login({ email, password });
      setToken(token);
      status(`Welcome ${user.email}`);
    } catch (error) {
      status(error.message);
    }
  });

  logoutBtn?.addEventListener('click', () => {
    clearToken();
    status('Logged out');
  });
};
