const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Get Order model
let Order;

// Load model dynamically
const loadModel = () => {
  if (!Order) {
    const OrderModel = require('../models/Order');
    const { sequelize } = require('../server');
    Order = OrderModel(sequelize);
  }
};

// Create order
router.post('/', async (req, res) => {
  try {
    const { items, billingInfo, paymentMethod, total, currency } = req.body;
    loadModel();
    
    // Generate order ID
    const orderId = 'TIC' + Math.floor(Math.random() * 1000000);
    
    // Get user from token if available
    let userId = null;
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      userId = decoded.id;
    }
    
    // Create order
    const order = await Order.create({
      user_id: userId || 1, // Default to user 1 if not logged in
      orderId,
      items,
      billingInfo,
      paymentMethod,
      total,
      currency: currency || 'USD',
      status: 'pending'
    });
    
    res.status(201).json(order);
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user orders
router.get('/', async (req, res) => {
  try {
    // Get user from token if available
    let userId = 1; // Default to user 1 if not logged in
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        userId = decoded.id;
      } catch (error) {
        console.error('Error verifying token:', error);
        // Use default user ID if token is invalid
      }
    }
    
    loadModel();
    
    const orders = await Order.findAll({
      where: { user_id: userId },
      order: [['created_at', 'DESC']]
    });
    
    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get order by ID
router.get('/:id', async (req, res) => {
  try {
    loadModel();
    
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Check if user is authorized (only the order owner can view)
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if (order.user_id !== decoded.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    res.json(order);
  } catch (err) {
    console.error('Error fetching order:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update order status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    loadModel();
    
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    await order.update({ status });
    
    res.json(order);
  } catch (err) {
    console.error('Error updating order status:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;