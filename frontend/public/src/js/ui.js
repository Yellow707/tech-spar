export const renderExpenseList = (expenses) => {
  const container = document.getElementById('expense-log');
  if (!container) return;
  if (!expenses.length) {
    container.textContent = 'No expenses recorded for this period';
    return;
  }
  const list = expenses
    .map(
      (exp) =>
        `<div class="pill"><span>${exp.date.slice(0, 10)}</span><strong>$${exp.amount}</strong><span>${exp.description || ''}</span></div>`
    )
    .join('');
  container.innerHTML = list;
};

export const renderCategoryBadges = (categories) => {
  const container = document.getElementById('categories');
  if (!container) return;
  container.innerHTML = categories
    .map(
      (cat) =>
        `<div class="pill" style="background:${cat.color || '#f5f5f5'}"><span>${cat.icon || '•'}</span><strong>${cat.name}</strong><span>${cat.type}</span></div>`
    )
    .join('');
};
