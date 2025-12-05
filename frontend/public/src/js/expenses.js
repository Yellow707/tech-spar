import { api } from './api.js';
import { renderExpenseList } from './ui.js';

export const bindExpenses = (categories = []) => {
  const addExpenseBtn = document.getElementById('add-expense');
  const categorySelect = document.getElementById('expense-category');
  const subcategorySelect = document.getElementById('expense-subcategory');

  if (categorySelect && categories.length) {
    categorySelect.innerHTML = categories
      .map((cat) => `<option value="${cat.id}">${cat.name} (${cat.type})</option>`)
      .join('');
    categorySelect.addEventListener('change', () => {
      const selected = categories.find((cat) => cat.id === categorySelect.value);
      subcategorySelect.innerHTML = selected?.subcategories
        .map((sub) => `<option value="${sub.id}">${sub.name}</option>`)
        .join('');
    });
    categorySelect.dispatchEvent(new Event('change'));
  }

  addExpenseBtn?.addEventListener('click', async () => {
    try {
      const payload = {
        amount: document.getElementById('expense-amount').value,
        categoryId: categorySelect?.value,
        subcategoryId: subcategorySelect?.value || undefined,
        description: document.getElementById('expense-description').value,
        date: document.getElementById('expense-date')?.value || undefined,
      };
      await api.expenses.create(payload);
      const expenses = await api.expenses.list({ month: new Date().toISOString().slice(0, 7) });
      renderExpenseList(expenses);
    } catch (error) {
      document.getElementById('report-output').textContent = error.message;
    }
  });
};
