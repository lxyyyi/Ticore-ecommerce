const express = require('express');
const router = express.Router();

// Import memory storage
const { productOperations } = require('../config/memoryStorage');

// Get Product model - use memory storage directly
const getProductModel = () => {
  try {
    const { Product } = require('../server');
    if (Product && typeof Product.findAll === 'function') {
      return Product;
    }
  } catch (e) {
    // Fall through to memory storage
  }
  return productOperations;
};

// Get all products
router.get('/', async (req, res) => {
  try {
    const Product = getProductModel();
    const { series, capacity, category } = req.query;
    const where = {};
    
    if (series) where.series = series;
    if (capacity) where.capacity = capacity;
    if (category) where.category = category;
    
    const products = await Product.findAll({ where });
    res.json(products);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get new arrivals
router.get('/new-arrivals', async (req, res) => {
  try {
    const Product = getProductModel();
    const products = await Product.findAll({
      order: [['id', 'DESC']],
      limit: 12
    });
    res.json(products);
  } catch (err) {
    console.error('Error fetching new arrivals:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const Product = getProductModel();
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create product (admin only)
router.post('/', async (req, res) => {
  try {
    const Product = getProductModel();
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update product (admin only)
router.put('/:id', async (req, res) => {
  try {
    const Product = getProductModel();
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.update(req.body);
    res.json(product);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete product (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const Product = getProductModel();
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;