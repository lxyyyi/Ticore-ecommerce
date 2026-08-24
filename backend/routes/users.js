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
    
    // Detect storage mode and verify password accordingly
    let isMatch;
    if (isBcryptHash(user.password)) {
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      isMatch = password === user.password;
    }
    
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    // If password was plain text, upgrade to bcrypt hash now
    if (!isBcryptHash(user.password)) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await user.update({ password: hashedPassword });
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

// Helper: safely persist addresses JSON for both Sequelize + memory storage modes
async function saveUserAddresses(UserModel, user, decodedId, newAddressesArr) {
  // For Sequelize: make sure JSON field is detected as changed by creating
  // a fresh array copy and using setDataValue + save()
  if (user && typeof user.save === 'function') {
    try {
      user.setDataValue('addresses', newAddressesArr);
      user.changed('addresses', true);
      await user.save();
      return newAddressesArr;
    } catch (e) {
      // Fall through to model-level update
    }
  }
  // Sequelize model-level update fallback
  if (UserModel && UserModel.update) {
    try {
      const result = await UserModel.update(
        { addresses: newAddressesArr },
        { where: { id: decodedId } }
      );
      if (result && (result[0] || result)) {
        return newAddressesArr;
      }
    } catch (e) {
      // Fall through to memory storage path
    }
  }
  // Memory storage: userOperations.update(id, data)
  try {
    await require('../config/memoryStorage').userOperations.update(decodedId, {
      addresses: newAddressesArr
    });
  } catch (e) {
    // If direct object reference, mutate in place
    if (user && typeof user === 'object') {
      user.addresses = newAddressesArr;
    }
  }
  return newAddressesArr;
}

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
    
    // Clone addresses array to avoid mutating Sequelize reference silently
    const currentAddresses = JSON.parse(JSON.stringify(user.addresses || []));
    const nextId = currentAddresses.length > 0
      ? Math.max(...currentAddresses.map(a => parseInt(a.id) || 0)) + 1
      : 1;
    const newAddress = {
      id: nextId,
      name: req.body.name || '',
      street: req.body.street || '',
      city: req.body.city || '',
      state: req.body.state || '',
      postalCode: req.body.postalCode || '',
      country: req.body.country || '',
      phone: req.body.phone || ''
    };
    currentAddresses.push(newAddress);

    const saved = await saveUserAddresses(User, user, decoded.id, currentAddresses);
    res.json(saved);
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
    
    const currentAddresses = JSON.parse(JSON.stringify(user.addresses || []));
    const addressIndex = currentAddresses.findIndex(
      addr => String(addr.id) === String(req.params.id)
    );
    
    if (addressIndex === -1) {
      return res.status(404).json({ error: 'Address not found' });
    }
    
    currentAddresses[addressIndex] = {
      ...currentAddresses[addressIndex],
      ...req.body,
      id: currentAddresses[addressIndex].id  // preserve id
    };

    const saved = await saveUserAddresses(User, user, decoded.id, currentAddresses);
    res.json(saved);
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
    
    const currentAddresses = JSON.parse(JSON.stringify(user.addresses || []));
    const filteredAddresses = currentAddresses.filter(
      addr => String(addr.id) !== String(req.params.id)
    );

    const saved = await saveUserAddresses(User, user, decoded.id, filteredAddresses);
    res.json(saved);
  } catch (err) {
    console.error('Error deleting address:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user addresses
router.get('/addresses', async (req, res) => {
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
    
    res.json(user.addresses || []);
  } catch (err) {
    console.error('Error fetching addresses:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user order statistics
router.get('/order-stats', async (req, res) => {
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

    // Try to get orders from Order model
    let totalOrders = 0;
    let pendingOrders = 0;
    let totalSpent = '0.00';

    try {
      const { Order } = require('../server');
      if (Order && typeof Order.findAll === 'function') {
        const orders = await Order.findAll({ where: { user_id: decoded.id } });
        totalOrders = orders.length;
        pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'processing').length;
        totalSpent = orders.reduce((sum, o) => sum + parseFloat(o.total || 0), 0).toFixed(2);
      }
    } catch (e) {
      // Order model not available, return zeros
    }

    res.json({ totalOrders, pendingOrders, totalSpent });
  } catch (err) {
    console.error('Error fetching order stats:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Helper: check if a password is bcrypt hashed
const isBcryptHash = (password) => {
  return typeof password === 'string' && password.startsWith('$2') && password.length > 30;
};

// Change password
router.put('/change-password', async (req, res) => {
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
    
    const { oldPassword, newPassword, currentPassword } = req.body;
    const effectiveOldPassword = oldPassword || currentPassword;
    
    // Validate input
    if (!effectiveOldPassword || !newPassword) {
      return res.status(400).json({ error: 'Current password and new password are required' });
    }
    
    // Check password length
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters' });
    }
    
    // Detect storage mode and verify password accordingly
    let isMatch;
    if (isBcryptHash(user.password)) {
      // MySQL/Sequelize mode: password is bcrypt hashed
      isMatch = await bcrypt.compare(effectiveOldPassword, user.password);
    } else {
      // Memory storage mode: password stored in plain text
      isMatch = effectiveOldPassword === user.password;
    }
    
    if (!isMatch) {
      return res.status(400).json({ error: '原密码不正确' });
    }
    
    // Check if new password is same as current
    let isSame;
    if (isBcryptHash(user.password)) {
      isSame = await bcrypt.compare(newPassword, user.password);
    } else {
      isSame = newPassword === user.password;
    }
    
    if (isSame) {
      return res.status(400).json({ error: '新密码不能与旧密码一致' });
    }
    
    // Update password - use bcrypt hash for both storage modes
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await user.update({ password: hashedPassword });
    
    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    console.error('Error changing password:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;