export const goalState = {
  items: [],
};

function formatCurrency(value) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(value || 0);
}

export function addGoal(goal) {
  goalState.items.push(goal);
}

export function renderGoals(listEl) {
  listEl.innerHTML = '';
  goalState.items.forEach((goal) => {
    const progress = goal.targetAmount ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) : 0;
    const item = document.createElement('div');
    item.className = 'goal-row';
    item.innerHTML = `
      <div class="goal-header">
        <div class="goal-name">${goal.name}</div>
        <div class="goal-amount">${formatCurrency(goal.currentAmount)} / ${formatCurrency(goal.targetAmount)}</div>
      </div>
      <div class="goal-progress">
        <div class="goal-progress-bar" style="width:${progress}%;"></div>
      </div>
      <div class="goal-meta">Deadline: ${goal.deadline || 'N/A'} • Priority: ${goal.priority}</div>
    `;
    listEl.appendChild(item);
  });
}
