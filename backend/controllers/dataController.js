const pool = require('../config/database');

async function exportJson(req, res, next) {
  try {
    const userId = req.user.id;
    const [expenses, goals] = await Promise.all([
      pool.query('SELECT * FROM expenses WHERE user_id = $1;', [userId]),
      pool.query('SELECT * FROM goals WHERE user_id = $1;', [userId]),
    ]);
    const exportDate = new Date().toISOString();
    return res.json({ exportDate, expenses: expenses.rows, goals: goals.rows });
  } catch (error) {
    return next(error);
  }
}

async function exportCsv(req, res, next) {
  try {
    const userId = req.user.id;
    const { rows } = await pool.query(
      `SELECT id, category_id, subcategory_id, amount, description, date, tags
       FROM expenses WHERE user_id = $1 ORDER BY date DESC;`,
      [userId],
    );
    const header = 'id,category_id,subcategory_id,amount,description,date,tags';
    const csv = rows
      .map((row) =>
        [
          row.id,
          row.category_id,
          row.subcategory_id || '',
          row.amount,
          `"${(row.description || '').replace(/"/g, '""')}"`,
          row.date.toISOString().split('T')[0],
          `"${(row.tags || []).join('|')}"`,
        ].join(','),
      )
      .join('\n');
    res.setHeader('Content-Type', 'text/csv');
    return res.send([header, csv].join('\n'));
  } catch (error) {
    return next(error);
  }
}

async function importJson(req, res, next) {
  try {
    const userId = req.user.id;
    const { expenses = [], goals = [] } = req.body || {};
    const expenseInsert = expenses.map((exp) =>
      pool.query(
        `INSERT INTO expenses (id, user_id, category_id, subcategory_id, amount, description, date, tags)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING;`,
        [exp.id, userId, exp.category_id, exp.subcategory_id, exp.amount, exp.description, exp.date, exp.tags || []],
      ),
    );
    const goalInsert = goals.map((goal) =>
      pool.query(
        `INSERT INTO goals (id, user_id, name, target_amount, current_amount, deadline, category_id, priority)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO NOTHING;`,
        [goal.id, userId, goal.name, goal.target_amount, goal.current_amount, goal.deadline, goal.category_id, goal.priority],
      ),
    );
    await Promise.all([...expenseInsert, ...goalInsert]);
    return res.status(201).json({ message: 'Data imported' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { exportJson, exportCsv, importJson };
