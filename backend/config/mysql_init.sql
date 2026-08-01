-- MySQL Initialization Script for Ticore E-commerce

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS ticore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE ticore;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(255),
  addresses JSON DEFAULT '[]',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create products table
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

-- Create orders table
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

-- Create carts table
CREATE TABLE IF NOT EXISTS carts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNIQUE,
  items JSON DEFAULT '[]',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Insert product data
INSERT INTO products (name, price, image, series, capacity, category, description, stock) VALUES
('Striped Star Thermal Flask', 26.99, '/images/products/product-1.jpg', 'summer-cool', '16oz', 'tumbler', 'Blue and white vertical stripes with fresh star pattern, comes with carry strap.', 100),
('Fruit Party Straw Cup', 29.99, '/images/products/product-2.jpg', 'summer-cool', '24oz', 'straw-cup', 'Strawberry, watermelon and lemon fruit pattern with transparent body for a refreshing summer look.', 100),
('Hot Girl Large Thermal Flask', 34.99, '/images/products/product-3.jpg', 'sweet-cool', '32oz', 'large-tumbler', 'Y2K hot girl style with large capacity design. A must-have for sweet and cool girls.', 100),
('Punk Rivet Thermal Flask', 28.99, '/images/products/product-4.jpg', 'sweet-cool', '20oz', 'tumbler', 'Punk style rivets and chain design. Top choice for trendy individualists.', 100),
('Ballet Lace Bow Thermal Flask', 27.99, '/images/products/product-5.jpg', 'girly-dream', '16oz', 'tumbler', 'Delicate lace trim with large bow. Ballet girl style, romantic and sweet.', 100),
('Cute Bunny Bow Thermal Flask', 24.99, '/images/products/product-6.jpg', 'girly-dream', '16oz', 'tumbler', 'Cute bunny pattern with bow detail. A healing cup full of girlish charm.', 100),
('Lily Floral Thermal Flask', 29.99, '/images/products/product-7.jpg', 'elegant-floral', '20oz', 'tumbler', 'Elegant lily pattern with refined temperament. The perfect gift for her.', 100),
('Spring Garden Ceramic Mug', 19.99, '/images/products/product-8.jpg', 'elegant-floral', '12oz', 'mug', 'Tulips, daisies and roses in a spring garden. Ceramic material, an office essential.', 100),
('Ginkgo Autumn Thermal Flask', 26.99, '/images/products/product-9.jpg', 'elegant-floral', '16oz', 'tumbler', 'Golden ginkgo leaf pattern with autumn atmosphere and premium texture.', 100),
('Classic Polka Dot Flask', 22.99, '/images/products/product-10.jpg', 'classic-minimalist', '16oz', 'tumbler', 'Timeless polka dot design. Simple, versatile and always in fashion.', 100),
('Quilted Diamond Pattern Flask', 25.99, '/images/products/product-11.jpg', 'classic-minimalist', '16oz', 'tumbler', 'Classic diamond quilted pattern with Chanel-style premium texture.', 100),
('Starry Night Glow Flask', 32.99, '/images/products/product-12.jpg', 'fantasy-theme', '20oz', 'tumbler', 'Glow-in-the-dark star pattern. Romantic starry sky theme that lights up at night.', 100),
('Desert Cactus Thermal Flask', 24.99, '/images/products/product-13.jpg', 'fantasy-theme', '16oz', 'tumbler', 'Desert sunset cactus pattern. A healing and warm unique design.', 100),
('Aladdin Magic Thermal Flask', 30.99, '/images/products/product-14.jpg', 'fantasy-theme', '20oz', 'tumbler', 'Arabian floral design inspired by One Thousand and One Nights. Mysterious and luxurious.', 100),
('Christmas Fair Isle Bear Flask', 27.99, '/images/products/product-15.jpg', 'holiday-limited', '16oz', 'tumbler', 'Fair Isle snowflake and bear pattern. A Christmas holiday limited edition.', 100),
('Pearl Handle Large Flask', 39.99, '/images/products/product-16.jpg', 'luxury-premium', '32oz', 'large-tumbler', 'Pearl handle design with elegant and noble luxury texture. An excellent gift choice.', 100);

-- Create indexes
CREATE INDEX idx_products_series ON products(series);
CREATE INDEX idx_products_capacity ON products(capacity);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_carts_user_id ON carts(user_id);

-- Create user and grant privileges
CREATE USER IF NOT EXISTS 'ticore'@'localhost' IDENTIFIED BY 'ticore123';
GRANT ALL PRIVILEGES ON ticore.* TO 'ticore'@'localhost';
FLUSH PRIVILEGES;