const { pool } = require('../config/database');
const cartService = require('./cartService');

async function createOrder(userId, shippingAddress) {
  const cart = await cartService.getCart(userId);
  if (!cart.items.length) {
    throw new Error('Cart is empty');
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total, shipping_address) VALUES ($1, $2, $3) RETURNING *',
      [userId, cart.total, shippingAddress || 'Default address']
    );
    const order = orderResult.rows[0];

    for (const item of cart.items) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES ($1, $2, $3, $4, $5)',
        [order.id, item.product_id, item.name, item.quantity, item.price]
      );
      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [item.quantity, item.product_id]);
    }

    await cartService.clearCart(userId);
    await client.query('COMMIT');
    return getOrderById(order.id, userId);
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function getOrdersByUser(userId) {
  const result = await pool.query(
    'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return result.rows;
}

async function getOrderById(orderId, userId) {
  const orderResult = await pool.query('SELECT * FROM orders WHERE id = $1 AND user_id = $2', [orderId, userId]);
  const order = orderResult.rows[0];
  if (!order) return null;
  const itemsResult = await pool.query('SELECT * FROM order_items WHERE order_id = $1', [orderId]);
  order.items = itemsResult.rows;
  return order;
}

module.exports = { createOrder, getOrdersByUser, getOrderById };
