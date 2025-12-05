const API_URL = window.FINANCIAL_DASHBOARD_API || 'http://localhost:3000/api';

function getAuthHeader() {
  const token = localStorage.getItem('fd_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(errText || response.statusText);
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return response.json();
  return response.text();
}

export const api = {
  async login(email, password) {
    return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  },
  async register(payload) {
    return request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
  },
  async getCategories() {
    return request('/categories');
  },
  async addExpense(payload) {
    return request('/expenses', { method: 'POST', body: JSON.stringify(payload) });
  },
  async getExpenses() {
    return request('/expenses');
  },
  async getReports() {
    return request('/reports/monthly');
  },
};

export function setToken(token) {
  localStorage.setItem('fd_token', token);
}

export function clearToken() {
  localStorage.removeItem('fd_token');
}
