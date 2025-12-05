const pool = require('../config/database');

async function upsertFinancialData(userId, monthYear, income) {
  const { rows } = await pool.query(
    `INSERT INTO financial_data (user_id, month_year, income)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id, month_year)
     DO UPDATE SET income = EXCLUDED.income, updated_at = NOW()
     RETURNING user_id AS "userId", month_year AS "monthYear", income, created_at AS "createdAt", updated_at AS "updatedAt";`,
    [userId, monthYear, income],
  );
  return rows[0];
}

async function getFinancialData(userId, monthYear) {
  const { rows } = await pool.query(
    `SELECT user_id AS "userId", month_year AS "monthYear", income, created_at AS "createdAt", updated_at AS "updatedAt"
     FROM financial_data WHERE user_id = $1 AND month_year = $2 LIMIT 1;`,
    [userId, monthYear],
  );
  return rows[0];
}

module.exports = { upsertFinancialData, getFinancialData };
