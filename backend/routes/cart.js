const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Get Cart model
let Cart;

// Load model dynamically
const loadModel = () => {
  if (!Cart) {
    const CartModel = require('../models/Cart');
    const { sequelize } = require('../server');
    Cart = CartModel(sequelize);
  }
};

// Get user cart
router.get('/', async (req, res) => {
  try {
    // Get user from token
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    loadModel();
    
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
    
    // Get user from token
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    loadModel();
    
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
    
    // Get user from token
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    loadModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      cart = await Cart.create({ user_id: decoded.id, items: [] });
    }
    
    // Add item to cart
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
    
    // Get user from token
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    loadModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    // Remove item from cart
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
    // Get user from token
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    loadModel();
    
    let cart = await Cart.findOne({ where: { user_id: decoded.id } });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    // Clear cart
    await cart.update({ items: [] });
    
    res.json(cart);
  } catch (err) {
    console.error('Error clearing cart:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;