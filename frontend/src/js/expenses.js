import { defaultCategories } from './categories.js';

export const expenseState = {
  items: [],
};

function categoryLookup(id) {
  return defaultCategories.find((cat) => cat.id === id);
}

function formatCurrency(value) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(value || 0);
}

export function addExpense(expense) {
  expenseState.items.unshift(expense);
}

export function renderExpenses(listEl) {
  listEl.innerHTML = '';
  expenseState.items.forEach((item) => {
    const cat = categoryLookup(item.categoryId);
    const row = document.createElement('div');
    row.className = 'expense-row';
    row.innerHTML = `
      <div class="expense-main">
        <div class="expense-icon" style="background:${cat?.color || '#218289'}">${cat?.icon || '💵'}</div>
        <div>
          <div class="expense-title">${item.description || 'Expense'}</div>
          <div class="expense-meta">${cat?.name || 'Unknown'} • ${item.date?.slice(0, 10)}</div>
        </div>
      </div>
      <div class="expense-amount">${formatCurrency(item.amount)}</div>
    `;
    listEl.appendChild(row);
  });
}

export function populateCategorySelect(selectEl) {
  selectEl.innerHTML = '';
  defaultCategories.forEach((cat) => {
    const option = document.createElement('option');
    option.value = cat.id;
    option.textContent = `${cat.icon} ${cat.name}`;
    selectEl.appendChild(option);
  });
}
