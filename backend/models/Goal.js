const pool = require('../config/database');

async function createGoal(goal) {
  const {
    id,
    userId,
    name,
    targetAmount,
    currentAmount = 0,
    deadline,
    categoryId = null,
    priority = 'medium',
  } = goal;

  const { rows } = await pool.query(
    `INSERT INTO goals (id, user_id, name, target_amount, current_amount, deadline, category_id, priority)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING *;`,
    [id, userId, name, targetAmount, currentAmount, deadline, categoryId, priority],
  );
  return rows[0];
}

async function updateGoal(id, userId, updates) {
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
    return getGoalById(id, userId);
  }

  const { rows } = await pool.query(
    `UPDATE goals SET ${fields.join(', ')} WHERE id = $1 AND user_id = $2 RETURNING *;`,
    values,
  );
  return rows[0];
}

async function addAmount(id, userId, increment) {
  const { rows } = await pool.query(
    `UPDATE goals SET current_amount = current_amount + $3 WHERE id = $1 AND user_id = $2
     RETURNING *;`,
    [id, userId, increment],
  );
  return rows[0];
}

async function getGoals(userId) {
  const { rows } = await pool.query(`SELECT * FROM goals WHERE user_id = $1 ORDER BY created_at DESC;`, [userId]);
  return rows;
}

async function getGoalById(id, userId) {
  const { rows } = await pool.query(`SELECT * FROM goals WHERE id = $1 AND user_id = $2 LIMIT 1;`, [id, userId]);
  return rows[0];
}

async function deleteGoal(id, userId) {
  const { rows } = await pool.query(`DELETE FROM goals WHERE id = $1 AND user_id = $2 RETURNING id;`, [id, userId]);
  return rows[0];
}

module.exports = {
  createGoal,
  updateGoal,
  addAmount,
  getGoals,
  getGoalById,
  deleteGoal,
};
