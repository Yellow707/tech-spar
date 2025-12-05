const pool = require('../config/database');

async function getAllCategories() {
  const { rows } = await pool.query(`
    SELECT id, name, type, icon, color, "order", default_budget_percentage AS "defaultBudgetPercentage",
           can_delete AS "canDelete", is_active AS "isActive", is_custom AS "isCustom"
    FROM categories
    WHERE is_active = TRUE
    ORDER BY type, "order";
  `);
  return rows;
}

async function getCategoriesByType(type) {
  const { rows } = await pool.query(
    `SELECT id, name, type, icon, color, "order", default_budget_percentage AS "defaultBudgetPercentage",
            can_delete AS "canDelete", is_active AS "isActive", is_custom AS "isCustom"
     FROM categories
     WHERE type = $1 AND is_active = TRUE
     ORDER BY "order"`,
    [type],
  );
  return rows;
}

async function getCategoryById(id) {
  const { rows } = await pool.query(
    `SELECT id, name, type, icon, color, "order", default_budget_percentage AS "defaultBudgetPercentage",
            can_delete AS "canDelete", is_active AS "isActive", is_custom AS "isCustom"
     FROM categories
     WHERE id = $1 LIMIT 1`,
    [id],
  );
  return rows[0];
}

async function createCategory(category) {
  const {
    id,
    name,
    type,
    icon,
    color,
    order = 99,
    defaultBudgetPercentage = 0,
    canDelete = true,
    isActive = true,
    isCustom = true,
    createdBy = null,
  } = category;

  const { rows } = await pool.query(
    `INSERT INTO categories (id, name, type, icon, color, "order", default_budget_percentage,
                             can_delete, is_active, is_custom, created_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING id, name, type, icon, color, "order", default_budget_percentage AS "defaultBudgetPercentage",
               can_delete AS "canDelete", is_active AS "isActive", is_custom AS "isCustom";`,
    [id, name, type, icon, color, order, defaultBudgetPercentage, canDelete, isActive, isCustom, createdBy],
  );
  return rows[0];
}

async function updateCategory(id, updates) {
  const fields = [];
  const values = [id];
  let index = 2;

  Object.entries(updates).forEach(([key, value]) => {
    if (value === undefined) return;
    fields.push(`${key} = $${index}`);
    values.push(value);
    index += 1;
  });

  if (!fields.length) {
    return getCategoryById(id);
  }

  const { rows } = await pool.query(
    `UPDATE categories SET ${fields.join(', ')} WHERE id = $1
     RETURNING id, name, type, icon, color, "order", default_budget_percentage AS "defaultBudgetPercentage",
               can_delete AS "canDelete", is_active AS "isActive", is_custom AS "isCustom";`,
    values,
  );
  return rows[0];
}

async function softDeleteCategory(id) {
  const { rows } = await pool.query(
    `UPDATE categories SET is_active = FALSE WHERE id = $1 RETURNING id;`,
    [id],
  );
  return rows[0];
}

async function addSubcategory(categoryId, sub) {
  const { rows } = await pool.query(
    `INSERT INTO subcategories (id, category_id, name, icon, "order", is_active)
     VALUES ($1, $2, $3, $4, $5, TRUE)
     RETURNING id, name, icon, "order", is_active AS "isActive", category_id AS "categoryId";`,
    [sub.id, categoryId, sub.name, sub.icon, sub.order || 99],
  );
  return rows[0];
}

async function removeSubcategory(categoryId, subId) {
  const { rows } = await pool.query(
    `UPDATE subcategories SET is_active = FALSE WHERE category_id = $1 AND id = $2 RETURNING id;`,
    [categoryId, subId],
  );
  return rows[0];
}

async function getSubcategories(categoryId) {
  const { rows } = await pool.query(
    `SELECT id, category_id AS "categoryId", name, icon, "order", is_active AS "isActive"
     FROM subcategories WHERE category_id = $1 AND is_active = TRUE ORDER BY "order";`,
    [categoryId],
  );
  return rows;
}

module.exports = {
  getAllCategories,
  getCategoriesByType,
  getCategoryById,
  createCategory,
  updateCategory,
  softDeleteCategory,
  addSubcategory,
  removeSubcategory,
  getSubcategories,
};
