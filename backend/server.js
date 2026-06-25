const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import database connection
const { sequelize, testConnection } = require('./config/db');

// Import models
let User, Product, Order, Cart;

// Set up database models
async function setupDatabase() {
  try {
    // 动态加载模型
    const UserModel = require('./models/User');
    const ProductModel = require('./models/Product');
    const OrderModel = require('./models/Order');
    const CartModel = require('./models/Cart');
    
    // 初始化模型
    User = UserModel(sequelize);
    Product = ProductModel(sequelize);
    Order = OrderModel(sequelize, User);
    Cart = CartModel(sequelize, User);
    
    // Sync database tables
    await sequelize.sync({ alter: true });
    console.log('Database tables synced successfully');
  } catch (error) {
    console.error('Error setting up database models:', error);
    process.exit(1); // 退出进程，因为我们不再使用内存存储作为 fallback
  }
}

// Set up database
async function initializeApp() {
  try {
    // Test database connection and initialize
    await testConnection();
    
    // Set up database models
    await setupDatabase();
    
    // Start server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Error initializing app:', error);
    process.exit(1);
  }
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Ticore backend API is running',
    storage: 'mysql'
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

// Export database connection for routes
module.exports = {
  sequelize
};