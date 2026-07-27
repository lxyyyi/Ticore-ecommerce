const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Import memory storage
const { userOperations } = require('../config/memoryStorage');

// Get User model - use memory storage directly
const getUserModel = () => {
  try {
    const { User } = require('../server');
    if (User && typeof User.findOne === 'function') {
      return User;
    }
  } catch (e) {
    // Fall through to memory storage
  }
  return userOperations;
};

// Register user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const User = getUserModel();
    
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await User.create({ name, email, password: hashedPassword, phone });
    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
    
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
  } catch (err) {
    console.error('Error registering user:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const User = getUserModel();
    
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' });
    
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, phone: user.phone } });
  } catch (err) {
    console.error('Error logging in user:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const User = getUserModel();
    
    const user = await User.findByPk(decoded.id, { attributes: { exclude: ['password'] } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error('Error fetching user profile:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user profile
router.put('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const User = getUserModel();
    
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    await user.update(req.body);
    
    res.json({ id: user.id, name: user.name, email: user.email, phone: user.phone, addresses: user.addresses });
  } catch (err) {
    console.error('Error updating user profile:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add address
router.post('/addresses', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const User = getUserModel();
    
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const addresses = user.addresses || [];
    const newAddress = {
      id: addresses.length > 0 ? Math.max(...addresses.map(a => a.id)) + 1 : 1,
      ...req.body
    };
    addresses.push(newAddress);
    
    await user.update({ addresses });
    
    res.json(addresses);
  } catch (err) {
    console.error('Error adding address:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update address
router.put('/addresses/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const User = getUserModel();
    
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const addresses = user.addresses || [];
    const addressIndex = addresses.findIndex(addr => addr.id == req.params.id);
    
    if (addressIndex === -1) {
      return res.status(404).json({ error: 'Address not found' });
    }
    
    addresses[addressIndex] = { ...addresses[addressIndex], ...req.body };
    
    await user.update({ addresses });
    
    res.json(addresses);
  } catch (err) {
    console.error('Error updating address:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete address
router.delete('/addresses/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const User = getUserModel();
    
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const addresses = user.addresses || [];
    const filteredAddresses = addresses.filter(addr => addr.id != req.params.id);
    
    await user.update({ addresses: filteredAddresses });
    
    res.json(filteredAddresses);
  } catch (err) {
    console.error('Error deleting address:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;