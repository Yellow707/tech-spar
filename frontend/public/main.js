const API_BASE = '/api';
let token = localStorage.getItem('token');

const setStatus = (id, message) => {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
};

const authHeaders = () => (token ? { Authorization: `Bearer ${token}` } : {});

const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const addExpenseBtn = document.getElementById('add-expense');
const saveFinancialBtn = document.getElementById('save-financial');
const loadReportBtn = document.getElementById('load-report');

registerBtn?.addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (res.ok) {
    token = data.token;
    localStorage.setItem('token', token);
    setStatus('auth-status', 'Registered and logged in');
  } else {
    setStatus('auth-status', data.message || 'Error registering');
  }
});

loginBtn?.addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (res.ok) {
    token = data.token;
    localStorage.setItem('token', token);
    setStatus('auth-status', 'Logged in');
  } else {
    setStatus('auth-status', data.message || 'Invalid credentials');
  }
});

addExpenseBtn?.addEventListener('click', async () => {
  const payload = {
    amount: document.getElementById('expense-amount').value,
    categoryId: document.getElementById('expense-category').value,
    subcategoryId: document.getElementById('expense-subcategory').value || undefined,
    description: document.getElementById('expense-description').value,
  };
  const res = await fetch(`${API_BASE}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  setStatus('report-output', JSON.stringify(data, null, 2));
});

saveFinancialBtn?.addEventListener('click', async () => {
  const payload = {
    monthlyIncome: Number(document.getElementById('income').value),
    mandatoryExpenses: Number(document.getElementById('needs').value),
    desiredExpenses: Number(document.getElementById('wants').value),
  };
  const res = await fetch(`${API_BASE}/financial-data`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  document.getElementById('financial-summary').textContent = JSON.stringify(data, null, 2);
});

loadReportBtn?.addEventListener('click', async () => {
  const res = await fetch(`${API_BASE}/reports/summary`, { headers: { ...authHeaders() } });
  const data = await res.json();
  document.getElementById('report-output').textContent = JSON.stringify(data, null, 2);
});
