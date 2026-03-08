const { pool } = require('../config/database');

async function getAllProducts(search, category) {
  let query = 'SELECT * FROM products WHERE 1=1';
  const params = [];
  let paramIndex = 1;

  if (search) {
    query += ` AND (name ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`;
    params.push(`%${search}%`);
    paramIndex++;
  }
  if (category) {
    query += ` AND category = $${paramIndex}`;
    params.push(category);
  }

  query += ' ORDER BY created_at DESC';
  const result = await pool.query(query, params);
  return result.rows;
}

async function getProductById(id) {
  const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
  return result.rows[0];
}

async function createProduct(data) {
  const result = await pool.query(
    `INSERT INTO products (name, description, price, stock, category, image_url)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [data.name, data.description, data.price, data.stock, data.category || null, data.image_url || null]
  );
  return result.rows[0];
}

async function updateProduct(id, data) {
  const result = await pool.query(
    `UPDATE products SET
      name = COALESCE($2, name),
      description = COALESCE($3, description),
      price = COALESCE($4, price),
      stock = COALESCE($5, stock),
      category = COALESCE($6, category),
      image_url = COALESCE($7, image_url),
      updated_at = CURRENT_TIMESTAMP
     WHERE id = $1 RETURNING *`,
    [id, data.name, data.description, data.price, data.stock, data.category, data.image_url]
  );
  return result.rows[0];
}

async function deleteProduct(id) {
  const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING id', [id]);
  return result.rowCount > 0;
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
