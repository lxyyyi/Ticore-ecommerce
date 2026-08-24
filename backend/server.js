const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files (images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Import database connection
const { sequelize, testConnection } = require('./config/db');

// Import memory storage as fallback
const { productOperations, userOperations, orderOperations, cartOperations } = require('./config/memoryStorage');

// Import models
let User, Product, Order, Cart;

// Storage mode
let storageMode = 'mysql';

// Set up database models with MySQL
async function setupDatabase() {
  try {
    const UserModel = require('./models/User');
    const ProductModel = require('./models/Product');
    const OrderModel = require('./models/Order');
    const CartModel = require('./models/Cart');
    
    User = UserModel(sequelize);
    Product = ProductModel(sequelize);
    Order = OrderModel(sequelize, User);
    Cart = CartModel(sequelize, User);
    
    // 更新 module.exports，确保路由文件能获取到模型
    module.exports.User = User;
    module.exports.Product = Product;
    module.exports.Order = Order;
    module.exports.Cart = Cart;
    
    await sequelize.sync({ alter: true });
    console.log('Database tables synced successfully');
  } catch (error) {
    console.error('Error setting up database models:', error);
    throw error;
  }
}

// Set up memory storage as fallback
function setupMemoryStorage() {
  console.log('Switching to memory storage mode');
  
  User = {
    findOne: userOperations.findOne,
    create: userOperations.create,
    findByPk: userOperations.findByPk,
    update: userOperations.update
  };
  
  Product = {
    findAll: productOperations.findAll,
    findByPk: productOperations.findByPk,
    create: productOperations.create,
    update: productOperations.update,
    destroy: productOperations.destroy
  };
  
  Order = {
    create: orderOperations.create,
    findAll: orderOperations.findAll,
    findByPk: orderOperations.findByPk,
    update: orderOperations.update
  };
  
  Cart = {
    findOne: cartOperations.findOne,
    create: cartOperations.create,
    update: cartOperations.update
  };
  
  storageMode = 'memory';
}

// Set up database
async function initializeApp() {
  try {
    // Test database connection and initialize
    const dbConnected = await testConnection();
    
    if (dbConnected) {
      // Set up database models
      await setupDatabase();
    } else {
      // Fallback to memory storage
      setupMemoryStorage();
    }
    
    // Start server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} (Storage: ${storageMode})`);
    });
  } catch (error) {
    console.error('Error initializing app:', error);
    // Fallback to memory storage on any error
    setupMemoryStorage();
    
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} (Storage: ${storageMode} - fallback)`);
    });
  }
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Ticore backend API is running',
    storage: storageMode
  });
});

// Import routes
const productRoutes = require('./routes/products');
const userRoutes = require('./routes/users');
const orderRoutes = require('./routes/orders');
const cartRoutes = require('./routes/cart');

// Use routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);

// Initialize app
initializeApp();

// Export database connection and models for routes
module.exports = {
  sequelize,
  User,
  Product,
  Order,
  Cart,
  storageMode
};