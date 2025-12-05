import { populateCategorySelect, addExpense, renderExpenses, expenseState } from './expenses.js';
import { addGoal, renderGoals } from './goals.js';
import { renderTypeBars } from './reports.js';

const formatCurrency = (value) => new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(value || 0);

const state = {
  income: 5000,
};

function updateSummary() {
  const needsCap = state.income * 0.5;
  const wantsCap = state.income * 0.3;
  const savingsCap = state.income * 0.2;
  const needsSpent = expenseState.items
    .filter((e) => e.type === 'needs')
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const wantsSpent = expenseState.items
    .filter((e) => e.type === 'wants')
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const savingsSpent = expenseState.items
    .filter((e) => e.type === 'savings')
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  document.querySelector('#kpi-income .kpi-value').textContent = formatCurrency(state.income);
  document.querySelector('#kpi-needs .kpi-value').textContent = `${formatCurrency(needsSpent)} / ${formatCurrency(
    needsCap,
  )}`;
  document.querySelector('#kpi-wants .kpi-value').textContent = `${formatCurrency(wantsSpent)} / ${formatCurrency(
    wantsCap,
  )}`;
  document.querySelector('#kpi-savings .kpi-value').textContent = `${formatCurrency(
    savingsSpent,
  )} / ${formatCurrency(savingsCap)}`;
}

function preloadDemoData() {
  [
    { description: 'Rent', categoryId: 'housing', amount: 1500, date: '2025-01-05', type: 'needs' },
    { description: 'Groceries', categoryId: 'food-groceries', amount: 320, date: '2025-01-08', type: 'needs' },
    { description: 'Gaming night', categoryId: 'entertainment', amount: 90, date: '2025-01-11', type: 'wants' },
  ].forEach((expense) => addExpense(expense));

  [
    { name: 'Emergency Fund', currentAmount: 1200, targetAmount: 5000, priority: 'high', deadline: '2025-12-01' },
    { name: 'Vacation', currentAmount: 800, targetAmount: 2500, priority: 'medium', deadline: '2025-08-01' },
  ].forEach((goal) => addGoal(goal));
}

function wireIncomeForm() {
  const form = document.querySelector('#income-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const incomeInput = form.querySelector('input[name="income"]');
    state.income = Number(incomeInput.value || 0);
    updateSummary();
  });
}

function wireExpenseForm() {
  const form = document.querySelector('#expense-form');
  const listEl = document.querySelector('#expenses-list');
  populateCategorySelect(form.querySelector('select[name="categoryId"]'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(form));
    const amount = Number(payload.amount || 0);
    addExpense({
      description: payload.description,
      categoryId: payload.categoryId,
      amount,
      date: payload.date || new Date().toISOString().slice(0, 10),
      type: payload.categoryId?.includes('housing') || payload.categoryId?.includes('food') || payload.categoryId?.includes('transportation') ? 'needs' : payload.categoryId?.includes('invest') || payload.categoryId?.includes('debt') ? 'savings' : 'wants',
    });
    renderExpenses(listEl);
    renderTypeBars(document.querySelector('#type-bars'));
    updateSummary();
    form.reset();
  });

  renderExpenses(listEl);
}

function wireGoalsForm() {
  const form = document.querySelector('#goal-form');
  const listEl = document.querySelector('#goals-list');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(form));
    addGoal({
      name: payload.name,
      targetAmount: Number(payload.targetAmount || 0),
      currentAmount: Number(payload.currentAmount || 0),
      deadline: payload.deadline,
      priority: payload.priority || 'medium',
    });
    renderGoals(listEl);
    form.reset();
  });

  renderGoals(listEl);
}

document.addEventListener('DOMContentLoaded', () => {
  preloadDemoData();
  renderExpenses(document.querySelector('#expenses-list'));
  renderGoals(document.querySelector('#goals-list'));
  renderTypeBars(document.querySelector('#type-bars'));
  updateSummary();
  wireIncomeForm();
  wireExpenseForm();
  wireGoalsForm();
});
