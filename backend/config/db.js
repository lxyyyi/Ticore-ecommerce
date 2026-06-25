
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
        ('50OZ MEDITERRANEAN WINE CHILLER', 39.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20mediterranean%20style%20retro%20design&image_size=square', 'mediterranean', '50oz', 'wine-chiller', 'Premium stainless steel wine chiller with Mediterranean style design. Keeps your wine at the perfect temperature for hours.', 100, NOW(), NOW()),
        ('24OZ MEDITERRANEAN STYLE BOTTLE', 32.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%20mediterranean%20style%20retro%20design&image_size=square', 'mediterranean', '24oz', 'bottle', 'Stylish Mediterranean style water bottle made of high-quality stainless steel. Perfect for everyday use.', 100, NOW(), NOW()),
        ('16OZ MEDITERRANEAN STYLE BOTTLE', 26.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2016oz%20mediterranean%20style&image_size=square', 'mediterranean', '16oz', 'bottle', 'Compact 16oz Mediterranean style water bottle, ideal for on-the-go use.', 100, NOW(), NOW()),
        ('10OZ MEDITERRANEAN STYLE TUMBLER', 19.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20mediterranean%20style&image_size=square', 'mediterranean', '10oz', 'tumbler', 'Elegant 10oz tumbler with Mediterranean design, perfect for hot or cold drinks.', 100, NOW(), NOW()),
        ('6OZ MEDITERRANEAN STYLE TUMBLER', 17.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20mediterranean%20style&image_size=square', 'mediterranean', '6oz', 'tumbler', 'Mini 6oz tumbler with Mediterranean style, great for espresso or small drinks.', 100, NOW(), NOW()),
        ('20OZ MEDITERRANEAN STYLE BOTTLE', 29.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20mediterranean%20style&image_size=square', 'mediterranean', '20oz', 'bottle', '20oz Mediterranean style water bottle, perfect for daily hydration.', 100, NOW(), NOW()),
        ('50OZ ASHSTONE WINE CHILLER', 39.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20ashstone%20style%20modern%20design&image_size=square', 'ashstone', '50oz', 'wine-chiller', 'Sleek ashstone style wine chiller with modern design. Keeps wine at optimal temperature.', 100, NOW(), NOW()),
        ('24OZ ASHSTONE FLIP LID BOTTLE', 32.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20ashstone%20style%20flip%20lid&image_size=square', 'ashstone', '24oz', 'bottle', '24oz ashstone style water bottle with flip lid for easy drinking.', 100, NOW(), NOW()),
        ('16OZ ASHSTONE TUMBLER', 23.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20ashstone%20style&image_size=square', 'ashstone', '16oz', 'tumbler', '16oz ashstone style tumbler with sleek design, perfect for any occasion.', 100, NOW(), NOW()),
        ('10OZ ASHSTONE TUMBLER', 19.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20ashstone%20style&image_size=square', 'ashstone', '10oz', 'tumbler', '10oz ashstone style tumbler, ideal for hot drinks like coffee or tea.', 100, NOW(), NOW()),
        ('20OZ ASHSTONE BOTTLE', 28.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20ashstone%20style&image_size=square', 'ashstone', '20oz', 'bottle', '20oz ashstone style water bottle, great for workouts and daily use.', 100, NOW(), NOW()),
        ('6OZ ASHSTONE TUMBLER', 16.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20ashstone%20style&image_size=square', 'ashstone', '6oz', 'tumbler', '6oz ashstone style tumbler, perfect for small servings of hot or cold drinks.', 100, NOW(), NOW()),
        ('50OZ BAROQUE WINE CHILLER', 42.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '50oz', 'wine-chiller', 'Elegant baroque style wine chiller with ornate design. Perfect for special occasions.', 100, NOW(), NOW()),
        ('20OZ BAROQUE STYLE BOTTLE', 29.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '20oz', 'bottle', '20oz baroque style water bottle with elegant design, perfect for formal events.', 100, NOW(), NOW()),
        ('16OZ BAROQUE STYLE TUMBLER', 25.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '16oz', 'tumbler', '16oz baroque style tumbler with ornate details, ideal for special occasions.', 100, NOW(), NOW()),
        ('6OZ BAROQUE STYLE TUMBLER', 17.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '6oz', 'tumbler', '6oz baroque style tumbler, perfect for espresso or small drinks at formal events.', 100, NOW(), NOW()),
        ('24OZ BAROQUE STYLE BOTTLE', 34.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '24oz', 'bottle', '24oz baroque style water bottle with intricate design, perfect for formal settings.', 100, NOW(), NOW()),
        ('10OZ BAROQUE STYLE TUMBLER', 21.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '10oz', 'tumbler', '10oz baroque style tumbler, ideal for hot drinks at formal gatherings.', 100, NOW(), NOW()),
        ('50OZ SPLASH PARTY WINE CHILLER', 41.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '50oz', 'wine-chiller', 'Vibrant splash party style wine chiller with colorful design. Perfect for parties and celebrations.', 100, NOW(), NOW()),
        ('24OZ SPLASH PARTY BOTTLE', 33.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '24oz', 'bottle', '24oz splash party style water bottle with vibrant colors, perfect for active lifestyles.', 100, NOW(), NOW()),
        ('16OZ SPLASH PARTY TUMBLER', 24.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '16oz', 'tumbler', '16oz splash party style tumbler with colorful design, great for outdoor activities.', 100, NOW(), NOW()),
        ('20OZ SPLASH PARTY BOTTLE', 30.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '20oz', 'bottle', '20oz splash party style water bottle, perfect for workouts and outdoor adventures.', 100, NOW(), NOW()),
        ('10OZ SPLASH PARTY TUMBLER', 20.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '10oz', 'tumbler', '10oz splash party style tumbler, ideal for hot or cold drinks on the go.', 100, NOW(), NOW()),
        ('6OZ SPLASH PARTY TUMBLER', 18.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '6oz', 'tumbler', '6oz splash party style tumbler, perfect for small drinks and shots.', 100, NOW(), NOW()),
        ('24OZ CLASSIC STYLE BOTTLE', 31.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20classic%20style&image_size=square', 'classic', '24oz', 'bottle', '24oz classic style water bottle with timeless design, perfect for everyday use.', 100, NOW(), NOW()),
        ('16OZ CLASSIC STYLE TUMBLER', 22.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20classic%20style&image_size=square', 'classic', '16oz', 'tumbler', '16oz classic style tumbler, ideal for any occasion.', 100, NOW(), NOW()),
        ('20OZ SPORT STYLE BOTTLE', 28.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20sport%20style&image_size=square', 'sport', '20oz', 'bottle', '20oz sport style water bottle, perfect for workouts and active lifestyles.', 100, NOW(), NOW()),
        ('10OZ SPORT STYLE TUMBLER', 19.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20sport%20style&image_size=square', 'sport', '10oz', 'tumbler', '10oz sport style tumbler, great for post-workout drinks.', 100, NOW(), NOW()),
        ('50OZ CLASSIC WINE CHILLER', 38.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20classic%20style&image_size=square', 'classic', '50oz', 'wine-chiller', '50oz classic style wine chiller, perfect for any wine collection.', 100, NOW(), NOW()),
        ('6OZ CLASSIC STYLE TUMBLER', 16.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20classic%20style&image_size=square', 'classic', '6oz', 'tumbler', '6oz classic style tumbler, ideal for small servings of hot or cold drinks.', 100, NOW(), NOW());
      `);
      console.log('Product data inserted successfully.');
    }
    
    // 创建索引
    await sequelize.query('CREATE INDEX IF NOT EXISTS idx_products_series ON products(series);');
    await sequelize.query('CREATE INDEX IF NOT EXISTS idx_products_capacity ON products(capacity);');
    await sequelize.query('CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);');
    await sequelize.query('CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);');
    await sequelize.query('CREATE INDEX IF NOT EXISTS idx_carts_user_id ON carts(user_id);');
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