import { expenseState } from './expenses.js';
import { defaultCategories } from './categories.js';

function sumByType() {
  const totals = { needs: 0, wants: 0, savings: 0 };
  expenseState.items.forEach((item) => {
    const cat = defaultCategories.find((c) => c.id === item.categoryId);
    if (cat) totals[cat.type] += Number(item.amount || 0);
  });
  return totals;
}

export function renderTypeBars(container) {
  const totals = sumByType();
  const total = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
  container.innerHTML = '';
  Object.entries(totals).forEach(([type, value]) => {
    const percent = Math.round((value / total) * 100);
    const bar = document.createElement('div');
    bar.className = 'type-bar';
    bar.innerHTML = `
      <div class="type-bar-label">${type.toUpperCase()} (${percent}%)</div>
      <div class="type-bar-track"><span class="type-bar-fill type-${type}" style="width:${percent}%;"></span></div>
    `;
    container.appendChild(bar);
  });
}
