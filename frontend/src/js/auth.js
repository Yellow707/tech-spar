import { api, setToken, clearToken } from './api.js';

export const authState = {
  user: null,
  token: localStorage.getItem('fd_token') || null,
};

export async function login(email, password) {
  const { token, user } = await api.login(email, password);
  setToken(token);
  authState.user = user;
  authState.token = token;
  return user;
}

export async function register(payload) {
  const { token, user } = await api.register(payload);
  setToken(token);
  authState.user = user;
  authState.token = token;
  return user;
}

export function logout() {
  clearToken();
  authState.user = null;
  authState.token = null;
}
