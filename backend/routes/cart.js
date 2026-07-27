const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Import memory storage
const { cartOperations } = require('../config/memoryStorage');

// Get Cart model - use memory storage directly
const getCartModel = () => {
  try {
    const { Cart } = require('../server');
    if (Cart && typeof Cart.findOne === 'function') {
      return Cart;
    }
  } catch (e) {
    // Fall through to memory storage
  }
  return cartOperations;
};

// Get user cart
router.get('/', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const Cart = getCartModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      cart = await Cart.create({ user_id: decoded.id, items: [] });
    }
    
    res.json(cart);
  } catch (err) {
    console.error('Error fetching cart:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update cart
router.put('/update', async (req, res) => {
  try {
    const { items } = req.body;
    
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const Cart = getCartModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      cart = await Cart.create({ user_id: decoded.id, items });
    } else {
      await cart.update({ items });
    }
    
    res.json(cart);
  } catch (err) {
    console.error('Error updating cart:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add item to cart
router.post('/add', async (req, res) => {
  try {
    const { product, quantity } = req.body;
    
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const Cart = getCartModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      cart = await Cart.create({ user_id: decoded.id, items: [] });
    }
    
    const items = cart.items || [];
    const existingItem = items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.push({ ...product, quantity });
    }
    
    await cart.update({ items });
    
    res.json(cart);
  } catch (err) {
    console.error('Error adding item to cart:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove item from cart
router.delete('/remove/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const Cart = getCartModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    const items = cart.items || [];
    const filteredItems = items.filter(item => item.id != productId);
    await cart.update({ items: filteredItems });
    
    res.json(cart);
  } catch (err) {
    console.error('Error removing item from cart:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Clear cart
router.delete('/clear', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const Cart = getCartModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    await cart.update({ items: [] });
    
    res.json(cart);
  } catch (err) {
    console.error('Error clearing cart:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;