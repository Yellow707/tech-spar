import { bindAuth } from './auth.js';
import { bindExpenses } from './expenses.js';
import { bindFinancialData } from './financialData.js';
import { bindReports } from './reports.js';
import { fetchCategories } from './categories.js';
import { renderCategoryBadges, renderExpenseList } from './ui.js';

const init = async () => {
  bindAuth();
  bindFinancialData();
  bindReports();

  try {
    const categories = await fetchCategories();
    renderCategoryBadges(categories);
    bindExpenses(categories);
  } catch (error) {
    const el = document.getElementById('categories');
    if (el) el.textContent = error.message;
  }

  try {
    const expenses = await (await import('./api.js')).api.expenses.list({ month: new Date().toISOString().slice(0, 7) });
    renderExpenseList(expenses);
  } catch (error) {
    document.getElementById('expense-log').textContent = error.message;
  }
};

document.addEventListener('DOMContentLoaded', init);
