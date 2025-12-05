const pool = require('../config/database');

async function createUser({ id, email, passwordHash, firstName, lastName, currency = 'USD' }) {
  const query = `
    INSERT INTO users (id, email, password, first_name, last_name, currency)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id, email, first_name AS "firstName", last_name AS "lastName", currency, created_at AS "createdAt";
  `;
  const values = [id, email, passwordHash, firstName, lastName, currency];
  const { rows } = await pool.query(query, values);
  return rows[0];
}

async function findByEmail(email) {
  const query = `
    SELECT id, email, password, first_name AS "firstName", last_name AS "lastName", currency
    FROM users
    WHERE email = $1
    LIMIT 1;
  `;
  const { rows } = await pool.query(query, [email]);
  return rows[0];
}

async function findById(id) {
  const query = `
    SELECT id, email, first_name AS "firstName", last_name AS "lastName", currency
    FROM users
    WHERE id = $1
    LIMIT 1;
  `;
  const { rows } = await pool.query(query, [id]);
  return rows[0];
}

module.exports = {
  createUser,
  findByEmail,
  findById,
};
