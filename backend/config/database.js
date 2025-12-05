export const initDatabase = () => {
  // In-memory datastore placeholder. Replace with PostgreSQL or MongoDB implementation as needed.
  return {
    users: [],
    expenses: [],
    goals: [],
    financialData: new Map(),
  };
};
