const { pool } = require('../config/database');

async function getOrCreateCart(userId) {
  let result = await pool.query('SELECT id FROM carts WHERE user_id = $1', [userId]);
  let cartId;
  if (result.rows.length === 0) {
    const insert = await pool.query('INSERT INTO carts (user_id) VALUES ($1) RETURNING id', [userId]);
    cartId = insert.rows[0].id;
  } else {
    cartId = result.rows[0].id;
  }
  return cartId;
}

async function addToCart(userId, productId, quantity = 1) {
  const cartId = await getOrCreateCart(userId);
  await pool.query(
    `INSERT INTO cart_items (cart_id, product_id, quantity)
     VALUES ($1, $2, $3)
     ON CONFLICT (cart_id, product_id) DO UPDATE SET quantity = cart_items.quantity + $3`,
    [cartId, productId, quantity]
  );
  return getCart(userId);
}

async function getCart(userId) {
  const cartId = await getOrCreateCart(userId);
  const result = await pool.query(
    `SELECT ci.id, ci.product_id, ci.quantity, p.name, p.price, p.image_url
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = $1`,
    [cartId]
  );
  const items = result.rows;
  const total = items.reduce((sum, i) => sum + parseFloat(i.price) * i.quantity, 0);
  return { items, total: total.toFixed(2) };
}

async function updateCartItem(userId, itemId, quantity) {
  const cartId = await getOrCreateCart(userId);
  if (quantity <= 0) {
    await pool.query('DELETE FROM cart_items WHERE id = $1 AND cart_id = $2', [itemId, cartId]);
  } else {
    await pool.query('UPDATE cart_items SET quantity = $1 WHERE id = $2 AND cart_id = $3', [quantity, itemId, cartId]);
  }
  return getCart(userId);
}

async function clearCart(userId) {
  const cartId = await getOrCreateCart(userId);
  await pool.query('DELETE FROM cart_items WHERE cart_id = $1', [cartId]);
  return { items: [], total: '0.00' };
}

module.exports = { addToCart, getCart, updateCartItem, clearCart, getOrCreateCart };
