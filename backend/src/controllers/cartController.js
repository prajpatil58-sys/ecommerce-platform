const cartService = require('../services/cartService');

async function addToCart(req, res) {
  try {
    const { productId, quantity } = req.body;
    if (!productId) return res.status(400).json({ error: 'productId is required' });
    const cart = await cartService.addToCart(req.user.id, productId, quantity || 1);
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getCart(req, res) {
  try {
    const cart = await cartService.getCart(req.user.id);
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateCartItem(req, res) {
  try {
    const { itemId, quantity } = req.body;
    if (!itemId) return res.status(400).json({ error: 'itemId is required' });
    const cart = await cartService.updateCartItem(req.user.id, itemId, quantity);
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { addToCart, getCart, updateCartItem };
