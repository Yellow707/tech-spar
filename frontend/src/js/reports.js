import { api } from './api.js';

export const bindReports = () => {
  const loadReportBtn = document.getElementById('load-report');
  loadReportBtn?.addEventListener('click', async () => {
    try {
      const summary = await api.reports.summary();
      document.getElementById('report-output').textContent = JSON.stringify(summary, null, 2);
    } catch (error) {
      document.getElementById('report-output').textContent = error.message;
    }
  });
};
