const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Import memory storage
const { orderOperations } = require('../config/memoryStorage');

// Get Order model - use memory storage directly
const getOrderModel = () => {
  try {
    const { Order } = require('../server');
    if (Order && typeof Order.create === 'function') {
      return Order;
    }
  } catch (e) {
    // Fall through to memory storage
  }
  return orderOperations;
};

// Create order
router.post('/', async (req, res) => {
  try {
    const { items, billingInfo, paymentMethod, total, currency } = req.body;
    const Order = getOrderModel();
    
    const orderId = 'TIC' + Math.floor(Math.random() * 1000000);
    
    let userId = null;
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
      userId = decoded.id;
    }
    
    const order = await Order.create({
      user_id: userId || 1,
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
    let userId = 1;
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        userId = decoded.id;
      } catch (error) {
        console.error('Error verifying token:', error);
      }
    }
    
    const Order = getOrderModel();
    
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

// Get order by ID (supports orderId string like TIC123456 or numeric primary id)
router.get('/:id', async (req, res) => {
  try {
    const Order = getOrderModel();
    const orderIdParam = req.params.id;
    
    let order = null;
    // Try looking up by orderId string first (TICxxxxxx format)
    if (typeof orderIdParam === 'string' && orderIdParam.startsWith('TIC')) {
      try {
        if (Order.findOne && typeof Order.findOne === 'function') {
          order = await Order.findOne({ where: { orderId: orderIdParam } });
        }
      } catch (e) {
        // Memory storage may not support findOne with where, fall through
      }
    }
    // If not found yet, try numeric primary key
    if (!order) {
      const numericId = parseInt(orderIdParam);
      if (!isNaN(numericId)) {
        order = await Order.findByPk(numericId);
      }
    }
    // For memory storage fallback: try findOne on orderOperations with orderId
    if (!order) {
      try {
        const allOrders = await Order.findAll({});
        order = allOrders.find(o =>
          o.orderId === orderIdParam || String(o.id) === String(orderIdParam)
        ) || null;
      } catch (e) {
        // ignore
      }
    }

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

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
    const Order = getOrderModel();
    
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