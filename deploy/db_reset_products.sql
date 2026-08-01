-- ============================================================
-- 重置 TICORE 产品数据重置脚本
--  用途：重新部署时，清空旧产品数据，重新插入 16 个新产品（全英文数据
--  执行：mysql -u ticore -p ticore < deploy/db_reset_products.sql
-- ============================================================

-- 1. 清空产品表（不影响 users/orders/carts 表）
TRUNCATE TABLE products;

-- 2. 重新插入 16 个新产品
INSERT INTO products (name, price, image, series, capacity, category, description, stock, created_at, updated_at) VALUES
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

SELECT '产品数据重置完成，共插入 ' AS message, COUNT(*) AS product_count FROM products;
