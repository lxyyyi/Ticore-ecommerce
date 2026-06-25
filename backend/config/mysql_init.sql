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
('50OZ MEDITERRANEAN WINE CHILLER', 39.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20mediterranean%20style%20retro%20design&image_size=square', 'mediterranean', '50oz', 'wine-chiller', 'Premium stainless steel wine chiller with Mediterranean style design. Keeps your wine at the perfect temperature for hours.', 100),
('24OZ MEDITERRANEAN STYLE BOTTLE', 32.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%20mediterranean%20style%20retro%20design&image_size=square', 'mediterranean', '24oz', 'bottle', 'Stylish Mediterranean style water bottle made of high-quality stainless steel. Perfect for everyday use.', 100),
('16OZ MEDITERRANEAN STYLE BOTTLE', 26.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2016oz%20mediterranean%20style&image_size=square', 'mediterranean', '16oz', 'bottle', 'Compact 16oz Mediterranean style water bottle, ideal for on-the-go use.', 100),
('10OZ MEDITERRANEAN STYLE TUMBLER', 19.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20mediterranean%20style&image_size=square', 'mediterranean', '10oz', 'tumbler', 'Elegant 10oz tumbler with Mediterranean design, perfect for hot or cold drinks.', 100),
('6OZ MEDITERRANEAN STYLE TUMBLER', 17.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20mediterranean%20style&image_size=square', 'mediterranean', '6oz', 'tumbler', 'Mini 6oz tumbler with Mediterranean style, great for espresso or small drinks.', 100),
('20OZ MEDITERRANEAN STYLE BOTTLE', 29.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20mediterranean%20style&image_size=square', 'mediterranean', '20oz', 'bottle', '20oz Mediterranean style water bottle, perfect for daily hydration.', 100),
('50OZ ASHSTONE WINE CHILLER', 39.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20ashstone%20style%20modern%20design&image_size=square', 'ashstone', '50oz', 'wine-chiller', 'Sleek ashstone style wine chiller with modern design. Keeps wine at optimal temperature.', 100),
('24OZ ASHSTONE FLIP LID BOTTLE', 32.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20ashstone%20style%20flip%20lid&image_size=square', 'ashstone', '24oz', 'bottle', '24oz ashstone style water bottle with flip lid for easy drinking.', 100),
('16OZ ASHSTONE TUMBLER', 23.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20ashstone%20style&image_size=square', 'ashstone', '16oz', 'tumbler', '16oz ashstone style tumbler with sleek design, perfect for any occasion.', 100),
('10OZ ASHSTONE TUMBLER', 19.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20ashstone%20style&image_size=square', 'ashstone', '10oz', 'tumbler', '10oz ashstone style tumbler, ideal for hot drinks like coffee or tea.', 100),
('20OZ ASHSTONE BOTTLE', 28.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20ashstone%20style&image_size=square', 'ashstone', '20oz', 'bottle', '20oz ashstone style water bottle, great for workouts and daily use.', 100),
('6OZ ASHSTONE TUMBLER', 16.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20ashstone%20style&image_size=square', 'ashstone', '6oz', 'tumbler', '6oz ashstone style tumbler, perfect for small servings of hot or cold drinks.', 100),
('50OZ BAROQUE WINE CHILLER', 42.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '50oz', 'wine-chiller', 'Elegant baroque style wine chiller with ornate design. Perfect for special occasions.', 100),
('20OZ BAROQUE STYLE BOTTLE', 29.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '20oz', 'bottle', '20oz baroque style water bottle with elegant design, perfect for formal events.', 100),
('16OZ BAROQUE STYLE TUMBLER', 25.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '16oz', 'tumbler', '16oz baroque style tumbler with ornate details, ideal for special occasions.', 100),
('6OZ BAROQUE STYLE TUMBLER', 17.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '6oz', 'tumbler', '6oz baroque style tumbler, perfect for espresso or small drinks at formal events.', 100),
('24OZ BAROQUE STYLE BOTTLE', 34.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '24oz', 'bottle', '24oz baroque style water bottle with intricate design, perfect for formal settings.', 100),
('10OZ BAROQUE STYLE TUMBLER', 21.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20baroque%20style%20elegant%20design&image_size=square', 'baroque', '10oz', 'tumbler', '10oz baroque style tumbler, ideal for hot drinks at formal gatherings.', 100),
('50OZ SPLASH PARTY WINE CHILLER', 41.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '50oz', 'wine-chiller', 'Vibrant splash party style wine chiller with colorful design. Perfect for parties and celebrations.', 100),
('24OZ SPLASH PARTY BOTTLE', 33.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '24oz', 'bottle', '24oz splash party style water bottle with vibrant colors, perfect for active lifestyles.', 100),
('16OZ SPLASH PARTY TUMBLER', 24.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '16oz', 'tumbler', '16oz splash party style tumbler with colorful design, great for outdoor activities.', 100),
('20OZ SPLASH PARTY BOTTLE', 30.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '20oz', 'bottle', '20oz splash party style water bottle, perfect for workouts and outdoor adventures.', 100),
('10OZ SPLASH PARTY TUMBLER', 20.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '10oz', 'tumbler', '10oz splash party style tumbler, ideal for hot or cold drinks on the go.', 100),
('6OZ SPLASH PARTY TUMBLER', 18.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20splash%20party%20colorful%20design&image_size=square', 'splash-party', '6oz', 'tumbler', '6oz splash party style tumbler, perfect for small drinks and shots.', 100),
('24OZ CLASSIC STYLE BOTTLE', 31.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20classic%20style&image_size=square', 'classic', '24oz', 'bottle', '24oz classic style water bottle with timeless design, perfect for everyday use.', 100),
('16OZ CLASSIC STYLE TUMBLER', 22.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20classic%20style&image_size=square', 'classic', '16oz', 'tumbler', '16oz classic style tumbler, ideal for any occasion.', 100),
('20OZ SPORT STYLE BOTTLE', 28.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20sport%20style&image_size=square', 'sport', '20oz', 'bottle', '20oz sport style water bottle, perfect for workouts and active lifestyles.', 100),
('10OZ SPORT STYLE TUMBLER', 19.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20sport%20style&image_size=square', 'sport', '10oz', 'tumbler', '10oz sport style tumbler, great for post-workout drinks.', 100),
('50OZ CLASSIC WINE CHILLER', 38.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20classic%20style&image_size=square', 'classic', '50oz', 'wine-chiller', '50oz classic style wine chiller, perfect for any wine collection.', 100),
('6OZ CLASSIC STYLE TUMBLER', 16.99, 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20classic%20style&image_size=square', 'classic', '6oz', 'tumbler', '6oz classic style tumbler, ideal for small servings of hot or cold drinks.', 100);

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