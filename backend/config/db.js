
const { Sequelize } = require('sequelize');

// 创建Sequelize实例
const sequelize = new Sequelize({
  host: process.env.DB_HOST || 'localhost',
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rose@19345nba',
  database: process.env.DB_NAME || 'ticore',
  dialect: 'mysql',
  port: process.env.DB_PORT || 3306
});

// 测试数据库连接并初始化
async function testConnection() {
  try {
    // 先连接到 MySQL 服务器
    const tempSequelize = new Sequelize({
      host: process.env.DB_HOST || 'localhost',
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'rose@19345nba',
      dialect: 'mysql',
      port: process.env.DB_PORT || 3306
    });
    
    await tempSequelize.authenticate();
    console.log('Connected to MySQL server successfully.');
    
    // 创建数据库（如果不存在）
    await tempSequelize.query('CREATE DATABASE IF NOT EXISTS ticore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;');
    console.log('Database created or already exists.');
    
    // 关闭临时连接
    await tempSequelize.close();
    
    // 现在连接到 ticore 数据库
    await sequelize.authenticate();
    console.log('MySQL connection has been established successfully.');
    
    // 初始化数据库表和数据
    await initializeDatabase();
    
    return true;
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    return false;
  }
}

// 初始化数据库
async function initializeDatabase() {
  try {
    // 使用 ticore 数据库
    await sequelize.query('USE ticore;');
    console.log('Using ticore database.');
    
    // 创建 users 表
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(255),
        addresses JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
    `);
    console.log('Users table created or already exists.');
    
    // 创建 products 表
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image VARCHAR(255) NOT NULL,
        series VARCHAR(255) NOT NULL,
        capacity VARCHAR(255) NOT NULL,
        category VARCHAR(255) NOT NULL,
        description TEXT,
        stock INT DEFAULT 100,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
    `);
    console.log('Products table created or already exists.');
    
    // 创建 orders 表
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        orderId VARCHAR(255) NOT NULL UNIQUE,
        total DECIMAL(10, 2) NOT NULL,
        status VARCHAR(255) DEFAULT 'pending',
        items JSON NOT NULL,
        billingInfo JSON NOT NULL,
        paymentMethod VARCHAR(255) NOT NULL,
        currency VARCHAR(255) DEFAULT 'USD',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
    `);
    console.log('Orders table created or already exists.');
    
    // 创建 carts 表
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS carts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT UNIQUE,
        items JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      );
    `);
    console.log('Carts table created or already exists.');
    
    // 插入产品数据
    const productCount = await sequelize.query('SELECT COUNT(*) FROM products;');
    if (productCount[0][0]['COUNT(*)'] === 0) {
      await sequelize.query(`
        INSERT INTO products (name, price, image, series, capacity, category, description, stock, createdAt, updatedAt) VALUES
        ('Striped Star Thermal Flask', 26.99, '/images/products/product-1.jpg', 'summer-cool', '16oz', 'tumbler', 'Blue and white vertical stripes with fresh star pattern, comes with carry strap.', 100, NOW(), NOW()),
        ('Fruit Party Straw Cup', 29.99, '/images/products/product-2.jpg', 'summer-cool', '24oz', 'straw-cup', 'Strawberry, watermelon and lemon fruit pattern with transparent body for a refreshing summer look.', 100, NOW(), NOW()),
        ('Hot Girl Large Thermal Flask', 34.99, '/images/products/product-3.jpg', 'sweet-cool', '32oz', 'large-tumbler', 'Y2K hot girl style with large capacity design. A must-have for sweet and cool girls.', 100, NOW(), NOW()),
        ('Punk Rivet Thermal Flask', 28.99, '/images/products/product-4.jpg', 'sweet-cool', '20oz', 'tumbler', 'Punk style rivets and chain design. Top choice for trendy individualists.', 100, NOW(), NOW()),
        ('Ballet Lace Bow Thermal Flask', 27.99, '/images/products/product-5.jpg', 'girly-dream', '16oz', 'tumbler', 'Delicate lace trim with large bow. Ballet girl style, romantic and sweet.', 100, NOW(), NOW()),
        ('Cute Bunny Bow Thermal Flask', 24.99, '/images/products/product-6.jpg', 'girly-dream', '16oz', 'tumbler', 'Cute bunny pattern with bow detail. A healing cup full of girlish charm.', 100, NOW(), NOW()),
        ('Lily Floral Thermal Flask', 29.99, '/images/products/product-7.jpg', 'elegant-floral', '20oz', 'tumbler', 'Elegant lily pattern with refined temperament. The perfect gift for her.', 100, NOW(), NOW()),
        ('Spring Garden Ceramic Mug', 19.99, '/images/products/product-8.jpg', 'elegant-floral', '12oz', 'mug', 'Tulips, daisies and roses in a spring garden. Ceramic material, an office essential.', 100, NOW(), NOW()),
        ('Ginkgo Autumn Thermal Flask', 26.99, '/images/products/product-9.jpg', 'elegant-floral', '16oz', 'tumbler', 'Golden ginkgo leaf pattern with autumn atmosphere and premium texture.', 100, NOW(), NOW()),
        ('Classic Polka Dot Flask', 22.99, '/images/products/product-10.jpg', 'classic-minimalist', '16oz', 'tumbler', 'Timeless polka dot design. Simple, versatile and always in fashion.', 100, NOW(), NOW()),
        ('Quilted Diamond Pattern Flask', 25.99, '/images/products/product-11.jpg', 'classic-minimalist', '16oz', 'tumbler', 'Classic diamond quilted pattern with Chanel-style premium texture.', 100, NOW(), NOW()),
        ('Starry Night Glow Flask', 32.99, '/images/products/product-12.jpg', 'fantasy-theme', '20oz', 'tumbler', 'Glow-in-the-dark star pattern. Romantic starry sky theme that lights up at night.', 100, NOW(), NOW()),
        ('Desert Cactus Thermal Flask', 24.99, '/images/products/product-13.jpg', 'fantasy-theme', '16oz', 'tumbler', 'Desert sunset cactus pattern. A healing and warm unique design.', 100, NOW(), NOW()),
        ('Aladdin Magic Thermal Flask', 30.99, '/images/products/product-14.jpg', 'fantasy-theme', '20oz', 'tumbler', 'Arabian floral design inspired by One Thousand and One Nights. Mysterious and luxurious.', 100, NOW(), NOW()),
        ('Christmas Fair Isle Bear Flask', 27.99, '/images/products/product-15.jpg', 'holiday-limited', '16oz', 'tumbler', 'Fair Isle snowflake and bear pattern. A Christmas holiday limited edition.', 100, NOW(), NOW()),
        ('Pearl Handle Large Flask', 39.99, '/images/products/product-16.jpg', 'luxury-premium', '32oz', 'large-tumbler', 'Pearl handle design with elegant and noble luxury texture. An excellent gift choice.', 100, NOW(), NOW());
      `);
      console.log('Product data inserted successfully.');
    }
    
    // 插入额外的吸管杯产品（如果不存在）
    const extraProducts = [
      ['Tropical Punch Straw Cup', 31.99, '/images/products/product-3.jpg', 'summer-cool', '24oz', 'straw-cup', 'Tropical fruit punch pattern with vibrant colors. Perfect for summer parties.', 100],
      ['Sunset Beach Straw Cup', 28.99, '/images/products/product-4.jpg', 'summer-cool', '24oz', 'straw-cup', 'Sunset beach scene with palm trees and waves.', 100],
      ['Cherry Blossom Straw Cup', 26.99, '/images/products/product-6.jpg', 'girly-dream', '24oz', 'straw-cup', 'Pink cherry blossom pattern with cute design.', 100],
      ['Ocean Wave Straw Cup', 33.99, '/images/products/product-9.jpg', 'elegant-floral', '24oz', 'straw-cup', 'Elegant ocean wave pattern with gradient blue design.', 100],
      ['Starry Sky Straw Cup', 29.99, '/images/products/product-12.jpg', 'fantasy-theme', '24oz', 'straw-cup', 'Starry night sky pattern with magical design.', 100]
    ];
    for (const product of extraProducts) {
      const [existing] = await sequelize.query(
        'SELECT id FROM products WHERE name = ? LIMIT 1',
        { replacements: [product[0]] }
      );
      if (!existing || existing.length === 0) {
        await sequelize.query(
          'INSERT INTO products (name, price, image, series, capacity, category, description, stock, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
          { replacements: product }
        );
      }
    }
    console.log('Extra straw-cup products inserted successfully.');
    
    // 创建索引（MySQL 不支持 CREATE INDEX IF NOT EXISTS，使用存储过程）
    const createIndexIfNotExists = async (indexName, tableName, columnName) => {
      try {
        await sequelize.query(`CREATE INDEX ${indexName} ON ${tableName}(${columnName});`);
        console.log(`Index ${indexName} created on ${tableName}(${columnName}).`);
      } catch (err) {
        if (err.message && err.message.includes('Duplicate key name')) {
          console.log(`Index ${indexName} already exists on ${tableName}.`);
        } else {
          throw err;
        }
      }
    };
    
    await createIndexIfNotExists('idx_products_series', 'products', 'series');
    await createIndexIfNotExists('idx_products_capacity', 'products', 'capacity');
    await createIndexIfNotExists('idx_products_category', 'products', 'category');
    await createIndexIfNotExists('idx_orders_user_id', 'orders', 'user_id');
    await createIndexIfNotExists('idx_carts_user_id', 'carts', 'user_id');
    console.log('Indexes created successfully.');
    
    // 创建 ticore 用户并授予权限
    await sequelize.query("CREATE USER IF NOT EXISTS 'ticore'@'localhost' IDENTIFIED BY 'ticore123';");
    await sequelize.query("GRANT ALL PRIVILEGES ON ticore.* TO 'ticore'@'localhost';");
    await sequelize.query('FLUSH PRIVILEGES;');
    console.log('User ticore created and granted privileges.');
    
    console.log('Database initialized successfully.');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
}

module.exports = { sequelize, testConnection };