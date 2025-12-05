const pool = require('../config/database');

async function createExpense(expense) {
  const {
    id,
    userId,
    categoryId,
    subcategoryId = null,
    amount,
    description = '',
    date,
    tags = [],
  } = expense;

  const { rows } = await pool.query(
    `INSERT INTO expenses (id, user_id, category_id, subcategory_id, amount, description, date, tags)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING *;`,
    [id, userId, categoryId, subcategoryId, amount, description, date, tags],
  );
  return rows[0];
}

async function updateExpense(id, userId, updates) {
  const fields = [];
  const values = [id, userId];
  let index = 3;

  Object.entries(updates).forEach(([key, value]) => {
    if (value === undefined) return;
    fields.push(`${key} = $${index}`);
    values.push(value);
    index += 1;
  });

  if (!fields.length) {
    return getExpenseById(id, userId);
  }

  const { rows } = await pool.query(
    `UPDATE expenses SET ${fields.join(', ')} WHERE id = $1 AND user_id = $2
     RETURNING *;`,
    values,
  );
  return rows[0];
}

async function getExpenseById(id, userId) {
  const { rows } = await pool.query(`SELECT * FROM expenses WHERE id = $1 AND user_id = $2 LIMIT 1;`, [id, userId]);
  return rows[0];
}

async function deleteExpense(id, userId) {
  const { rows } = await pool.query(`DELETE FROM expenses WHERE id = $1 AND user_id = $2 RETURNING id;`, [id, userId]);
  return rows[0];
}

async function getExpenses(userId, filters = {}) {
  const where = ['user_id = $1'];
  const values = [userId];
  let index = 2;

  if (filters.categoryId) {
    where.push(`category_id = $${index}`);
    values.push(filters.categoryId);
    index += 1;
  }
  if (filters.subcategoryId) {
    where.push(`subcategory_id = $${index}`);
    values.push(filters.subcategoryId);
    index += 1;
  }
  if (filters.startDate) {
    where.push(`date >= $${index}`);
    values.push(filters.startDate);
    index += 1;
  }
  if (filters.endDate) {
    where.push(`date <= $${index}`);
    values.push(filters.endDate);
    index += 1;
  }

  const { rows } = await pool.query(
    `SELECT * FROM expenses WHERE ${where.join(' AND ')} ORDER BY date DESC;`,
    values,
  );
  return rows;
}

async function getStatsByCategory(userId) {
  const { rows } = await pool.query(
    `SELECT c.id, c.name, c.type, c.color, SUM(e.amount) AS total
     FROM expenses e
     JOIN categories c ON e.category_id = c.id
     WHERE e.user_id = $1
     GROUP BY c.id, c.name, c.type, c.color;`,
    [userId],
  );
  return rows;
}

async function getStatsByType(userId) {
  const { rows } = await pool.query(
    `SELECT c.type, SUM(e.amount) AS total
     FROM expenses e
     JOIN categories c ON e.category_id = c.id
     WHERE e.user_id = $1
     GROUP BY c.type;`,
    [userId],
  );
  return rows;
}

async function getMonthlyStats(userId) {
  const { rows } = await pool.query(
    `SELECT TO_CHAR(date_trunc('month', e.date), 'YYYY-MM') AS month, SUM(e.amount) AS total
     FROM expenses e
     WHERE e.user_id = $1
     GROUP BY 1
     ORDER BY 1 DESC;`,
    [userId],
  );
  return rows;
}

module.exports = {
  createExpense,
  updateExpense,
  getExpenseById,
  deleteExpense,
  getExpenses,
  getStatsByCategory,
  getStatsByType,
  getMonthlyStats,
};
