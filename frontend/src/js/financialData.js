import { api } from './api.js';

export const bindFinancialData = () => {
  const saveFinancialBtn = document.getElementById('save-financial');
  saveFinancialBtn?.addEventListener('click', async () => {
    try {
      const payload = {
        monthlyIncome: Number(document.getElementById('income').value),
        mandatoryExpenses: Number(document.getElementById('needs').value),
        desiredExpenses: Number(document.getElementById('wants').value),
      };
      const data = await api.financial.save(payload);
      document.getElementById('financial-summary').textContent = JSON.stringify(data, null, 2);
    } catch (error) {
      document.getElementById('financial-summary').textContent = error.message;
    }
  });
};
