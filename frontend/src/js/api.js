const API_BASE = '/api';

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const request = async (path, options = {}) => {
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(options.headers || {}),
    },
  };
  const res = await fetch(`${API_BASE}${path}`, config);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export const api = {
  auth: {
    register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
    login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
    verify: () => request('/auth/verify'),
  },
  expenses: {
    create: (payload) => request('/expenses', { method: 'POST', body: JSON.stringify(payload) }),
    list: (query = {}) => {
      const params = new URLSearchParams(query);
      return request(`/expenses${params.toString() ? `?${params}` : ''}`);
    },
  },
  financial: {
    save: (payload) => request('/financial-data', { method: 'PUT', body: JSON.stringify(payload) }),
  },
  reports: {
    summary: () => request('/reports/summary'),
  },
  categories: {
    list: () => request('/categories'),
  },
};

export const setToken = (token) => localStorage.setItem('token', token);
export const clearToken = () => localStorage.removeItem('token');
