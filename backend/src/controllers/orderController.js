const orderService = require('../services/orderService');

async function createOrder(req, res) {
  try {
    const { shippingAddress } = req.body;
    const order = await orderService.createOrder(req.user.id, shippingAddress);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getOrders(req, res) {
  try {
    const orders = await orderService.getOrdersByUser(req.user.id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getOrder(req, res) {
  try {
    const order = await orderService.getOrderById(req.params.id, req.user.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { createOrder, getOrders, getOrder };
