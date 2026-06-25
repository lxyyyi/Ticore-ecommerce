<template>
  <div class="product-detail">
    <!-- 产品面包屑导航 -->
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span>/</span>
        <router-link :to="`/catalog?series=${product.series}`">{{ product.series || 'Products' }}</router-link>
        <span>/</span>
        <span class="current">{{ product.name }}</span>
      </div>
    </div>
    
    <!-- 产品内容 -->
    <div class="container">
      <div class="product-content">
        <!-- 产品图片画廊 -->
        <div class="product-images">
          <div class="image-gallery">
            <div class="thumbnail-list">
              <div 
                v-for="(image, index) in productImages" 
                :key="index"
                class="thumbnail-item"
                :class="{ active: selectedImage === index }"
                @click="selectedImage = index"
              >
                <img :src="image" :alt="`${product.name} ${index + 1}`" class="thumbnail" loading="lazy">
              </div>
            </div>
            <div class="main-image-container">
              <img 
                :src="productImages[selectedImage]" 
                :alt="product.name" 
                class="main-image"
                loading="lazy"
                @mouseenter="isZooming = true"
                @mouseleave="isZooming = false"
              >
              <div class="image-zoom" v-if="isZooming"></div>
            </div>
          </div>
        </div>
        
        <!-- 产品信息 -->
        <div class="product-info">
          <h1 class="product-name fade-in">{{ product.name }}</h1>
          <p class="product-price fade-in" :style="{ animationDelay: '0.1s' }">${{ product.price }} USD</p>
          
          <!-- 产品描述 -->
          <div class="product-description fade-in" :style="{ animationDelay: '0.2s' }">
            <p>{{ product.description || 'No description available' }}</p>
          </div>
          
          <!-- 产品规格 -->
          <div class="product-specs fade-in" :style="{ animationDelay: '0.3s' }">
            <h3 class="specs-title">Product Specs</h3>
            <div class="specs-grid">
              <div class="spec-item">
                <span class="spec-label">Series</span>
                <span class="spec-value">{{ product.series || 'N/A' }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Capacity</span>
                <span class="spec-value">{{ product.capacity || 'N/A' }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Category</span>
                <span class="spec-value">{{ product.category || 'N/A' }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Stock</span>
                <span class="spec-value">{{ product.stock || 0 }} available</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Material</span>
                <span class="spec-value">{{ product.material || 'Stainless Steel' }}</span>
              </div>
              <div class="spec-item">
                <span class="spec-label">Color</span>
                <span class="spec-value">{{ product.color || 'Silver' }}</span>
              </div>
            </div>
          </div>
          
          <!-- 数量控制 -->
          <div class="quantity-section fade-in" :style="{ animationDelay: '0.4s' }">
            <h3 class="section-title-small">Quantity</h3>
            <div class="quantity-control">
              <button class="quantity-btn" @click="decreaseQuantity" :disabled="quantity <= 1">-</button>
              <input type="number" v-model.number="quantity" min="1" class="quantity-input">
              <button class="quantity-btn" @click="increaseQuantity">+</button>
            </div>
          </div>
          
          <!-- 产品操作 -->
          <div class="product-actions fade-in" :style="{ animationDelay: '0.5s' }">
            <button class="add-to-cart-btn" @click="addToCart">
              <svg viewBox="0 0 24 24" width="18" height="18" class="btn-icon">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
              Add to Cart
            </button>
            <button class="buy-now-btn" @click="buyNow">
              <svg viewBox="0 0 24 24" width="18" height="18" class="btn-icon">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              Buy Now
            </button>
          </div>
          
          <!-- 产品标签 -->
          <div class="product-tags fade-in" :style="{ animationDelay: '0.6s' }">
            <span class="tag">Free Shipping</span>
            <span class="tag">30-Day Returns</span>
            <span class="tag">1-Year Warranty</span>
          </div>
        </div>
      </div>
      
      <!-- 产品详细信息 -->
      <div class="product-details-section">
        <div class="detail-tabs">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            class="tab-button"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            {{ tab.name }}
          </button>
        </div>
        <div class="tab-content">
          <div v-if="activeTab === 'description'" class="tab-panel fade-in">
            <h3>Product Description</h3>
            <p>{{ product.longDescription || product.description || 'No detailed description available' }}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </div>
          <div v-if="activeTab === 'specifications'" class="tab-panel fade-in">
            <h3>Specifications</h3>
            <div class="specs-table">
              <div class="spec-row">
                <span class="spec-key">Material</span>
                <span class="spec-value">{{ product.material || 'Stainless Steel' }}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Capacity</span>
                <span class="spec-value">{{ product.capacity || 'N/A' }}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Dimensions</span>
                <span class="spec-value">{{ product.dimensions || 'N/A' }}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Weight</span>
                <span class="spec-value">{{ product.weight || 'N/A' }}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Color</span>
                <span class="spec-value">{{ product.color || 'Silver' }}</span>
              </div>
              <div class="spec-row">
                <span class="spec-key">Care Instructions</span>
                <span class="spec-value">{{ product.care || 'Hand wash recommended' }}</span>
              </div>
            </div>
          </div>
          <div v-if="activeTab === 'reviews'" class="tab-panel fade-in">
            <h3>Customer Reviews</h3>
            <div class="reviews-list">
              <div class="review-item">
                <div class="review-header">
                  <span class="reviewer-name">John Doe</span>
                  <div class="review-rating">
                    <span class="star filled">★</span>
                    <span class="star filled">★</span>
                    <span class="star filled">★</span>
                    <span class="star filled">★</span>
                    <span class="star filled">★</span>
                  </div>
                </div>
                <p class="review-text">This product is amazing! The quality is top-notch and it looks exactly like the pictures. I'm very happy with my purchase.</p>
                <span class="review-date">January 15, 2026</span>
              </div>
              <div class="review-item">
                <div class="review-header">
                  <span class="reviewer-name">Jane Smith</span>
                  <div class="review-rating">
                    <span class="star filled">★</span>
                    <span class="star filled">★</span>
                    <span class="star filled">★</span>
                    <span class="star filled">★</span>
                    <span class="star">★</span>
                  </div>
                </div>
                <p class="review-text">Great product, but a bit smaller than I expected. Overall, very satisfied with the quality and design.</p>
                <span class="review-date">January 10, 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 推荐产品 -->
      <div class="product-recommendations">
        <h2 class="section-title">You may also like</h2>
        <div class="recommendation-grid">
          <div class="recommendation-card fade-in hover-scale" v-for="(recProduct, index) in recommendedProducts" :key="recProduct.id" :style="{ animationDelay: `${index * 0.1}s` }">
            <router-link :to="`/product/${recProduct.id}`" class="recommendation-link">
              <div class="recommendation-image-container">
                <img :src="recProduct.image" :alt="recProduct.name" class="recommendation-image" loading="lazy">
                <div class="recommendation-overlay">
                  <span class="quick-view">Quick View</span>
                </div>
              </div>
              <h3 class="recommendation-name">{{ recProduct.name }}</h3>
              <p class="recommendation-price">${{ recProduct.price }} USD</p>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductDetail',
  data() {
    return {
      product: {
        id: '',
        name: '',
        price: '',
        image: '',
        description: '',
        longDescription: '',
        series: '',
        capacity: '',
        category: '',
        stock: 0,
        material: '',
        color: '',
        dimensions: '',
        weight: '',
        care: ''
      },
      recommendedProducts: [],
      quantity: 1,
      productImages: [],
      selectedImage: 0,
      isZooming: false,
      activeTab: 'description',
      tabs: [
        { id: 'description', name: 'Description' },
        { id: 'specifications', name: 'Specifications' },
        { id: 'reviews', name: 'Reviews' }
      ]
    }
  },
  mounted() {
    this.loadProduct()
    this.loadRecommendedProducts()
  },
  methods: {
    async loadProduct() {
      const productId = this.$route.params.id
      try {
        const response = await fetch(`http://localhost:5000/api/products/${productId}`)
        const data = await response.json()
        this.product = data
        this.generateProductImages(data.image)
      } catch (error) {
        console.error('Error loading product:', error)
        // 使用本地数据作为备份
        const fallbackProduct = {
          id: productId,
          name: '50OZ MEDITERRANEAN WINE CHILLER',
          price: '39.99',
          image: 'https://picsum.photos/400/400?random=30',
          description: 'Elegant stainless steel wine chiller with Mediterranean style design. Keep your wine at the perfect temperature for hours.',
          longDescription: 'Our 50OZ MEDITERRANEAN WINE CHILLER is crafted from premium stainless steel with a beautiful Mediterranean style design. It features double-wall insulation to keep your wine at the perfect temperature for hours, whether you\'re enjoying a glass at home or entertaining guests. The sleek design and durable construction make it the perfect addition to any home bar or kitchen.',
          series: 'mediterranean',
          capacity: '50oz',
          category: 'wine-chiller',
          stock: 50,
          material: 'Stainless Steel',
          color: 'Silver',
          dimensions: '8.5 x 8.5 x 12 inches',
          weight: '3.5 lbs',
          care: 'Hand wash recommended'
        }
        this.product = fallbackProduct
        this.generateProductImages(fallbackProduct.image)
      }
    },
    /**
     * 生成产品图片画廊
     * @param {string} mainImage - 主图片URL
     */
    generateProductImages(mainImage) {
      // 生成多个产品图片变体
      this.productImages = [
        mainImage,
        mainImage.replace('&image_size=square', '&image_size=portrait_4_3'),
        mainImage.replace('&image_size=square', '&image_size=landscape_16_9'),
        mainImage.replace('&image_size=square', '&image_size=square')
      ]
    },
    async loadRecommendedProducts() {
      try {
        const response = await fetch('http://localhost:5000/api/products')
        const data = await response.json()
        // 随机选择4个商品作为推荐
        this.recommendedProducts = data
          .filter(p => p.id !== this.$route.params.id)
          .sort(() => 0.5 - Math.random())
          .slice(0, 4)
      } catch (error) {
        console.error('Error loading recommended products:', error)
        // 使用本地数据作为备份
        this.recommendedProducts = [
          {
            id: 2,
            name: '24OZ MEDITERRANEAN STYLE BOTTLE',
            price: '32.99',
            image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%20mediterranean%20style%20retro%20design&image_size=square'
          },
          {
            id: 3,
            name: '16OZ MEDITERRANEAN STYLE BOTTLE',
            price: '26.99',
            image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2016oz%20mediterranean%20style&image_size=square'
          },
          {
            id: 5,
            name: '50OZ ASHSTONE WINE CHILLER',
            price: '39.99',
            image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20ashstone%20style%20modern%20design&image_size=square'
          },
          {
            id: 6,
            name: '24OZ ASHSTONE FLIP LID BOTTLE',
            price: '32.99',
            image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20ashstone%20style%20flip%20lid&image_size=square'
          }
        ]
      }
    },
    decreaseQuantity() {
      if (this.quantity > 1) {
        this.quantity--
      }
    },
    increaseQuantity() {
      this.quantity++
    },
    addToCart() {
      // 获取当前购物车
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      
      // 检查商品是否已在购物车中
      const existingItem = cart.find(item => item.id === this.product.id)
      
      if (existingItem) {
        // 增加数量
        existingItem.quantity += this.quantity
      } else {
        // 添加新商品
        cart.push({
          ...this.product,
          quantity: this.quantity
        })
      }
      
      // 保存到localStorage
      localStorage.setItem('cart', JSON.stringify(cart))
      
      // 触发购物车数量更新
      this.$emit('update-cart')
      // 触发全局事件
      window.dispatchEvent(new Event('update-cart'))
      
      // 提示用户
      alert('Added to cart!')
    },
    buyNow() {
      // 清空购物车，只添加当前商品
      const cart = [{
        ...this.product,
        quantity: this.quantity
      }]
      
      // 保存到localStorage
      localStorage.setItem('cart', JSON.stringify(cart))
      
      // 触发购物车数量更新
      this.$emit('update-cart')
      // 触发全局事件
      window.dispatchEvent(new Event('update-cart'))
      
      // 跳转到结算页面
      this.$router.push('/checkout')
    }
  }
}
</script>

<style scoped>
/* 全局样式 */
.product-detail {
  padding: 40px 0 80px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 面包屑导航 */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 40px;
  font-size: 0.9rem;
  color: #666;
}

.breadcrumb a {
  color: #0071e3;
  text-decoration: none;
  transition: color 0.2s;
}

.breadcrumb a:hover {
  color: #0066cc;
  text-decoration: underline;
}

.breadcrumb .current {
  color: #333;
  font-weight: 500;
}

/* 产品内容 */
.product-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  margin-bottom: 100px;
  align-items: start;
}

/* 图片画廊 */
.image-gallery {
  display: flex;
  gap: 20px;
}

.thumbnail-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 80px;
}

.thumbnail-item {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.thumbnail-item:hover {
  border-color: #0071e3;
  transform: scale(1.05);
}

.thumbnail-item.active {
  border-color: #0071e3;
  box-shadow: 0 0 0 1px rgba(0, 113, 227, 0.3);
}

.thumbnail {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.main-image-container {
  position: relative;
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  background: #f5f5f5;
}

.main-image {
  width: 100%;
  height: 500px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.main-image-container:hover .main-image {
  transform: scale(1.02);
}

.image-zoom {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(2px);
  pointer-events: none;
  transition: all 0.3s ease;
}

/* 产品信息 */
.product-info {
  padding: 20px 0;
}

.product-name {
  font-size: 2.8rem;
  font-weight: 600;
  margin-bottom: 20px;
  color: #1d1d1f;
  line-height: 1.2;
  text-decoration: none;
  border-bottom: none;
}

.product-price {
  font-size: 1.8rem;
  font-weight: 500;
  color: #6e6e73;
  margin-bottom: 30px;
  text-decoration: none;
  border-bottom: none;
}

.product-description {
  margin-bottom: 40px;
  line-height: 1.6;
  color: #424245;
  font-size: 1.1rem;
}

/* 产品规格 */
.product-specs {
  margin-bottom: 40px;
  padding: 24px;
  background: #f5f5f7;
  border-radius: 12px;
}

.specs-title {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 20px;
  color: #1d1d1f;
}

.specs-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.spec-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.spec-label {
  font-size: 0.9rem;
  color: #6e6e73;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.spec-value {
  font-size: 1rem;
  font-weight: 500;
  color: #1d1d1f;
}

/* 数量控制 */
.quantity-section {
  margin-bottom: 30px;
}

.section-title-small {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 16px;
  color: #1d1d1f;
}

.quantity-control {
  display: flex;
  align-items: center;
  width: 150px;
  border: 1px solid #d2d2d7;
  border-radius: 8px;
  overflow: hidden;
  background: white;
}

.quantity-btn {
  width: 40px;
  height: 40px;
  background: #f5f5f7;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  font-weight: 500;
  color: #1d1d1f;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-btn:hover:not(:disabled) {
  background: #e8e8ed;
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-input {
  width: 70px;
  height: 40px;
  padding: 0 12px;
  text-align: center;
  border: none;
  border-left: 1px solid #d2d2d7;
  border-right: 1px solid #d2d2d7;
  font-size: 1rem;
  font-weight: 500;
  color: #1d1d1f;
  background: white;
}

.quantity-input:focus {
  outline: none;
  box-shadow: inset 0 0 0 2px #0071e3;
}

/* 产品操作 */
.product-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 30px;
}

.add-to-cart-btn,
.buy-now-btn {
  padding: 16px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.add-to-cart-btn {
  background: #0071e3;
  color: white;
}

.add-to-cart-btn:hover {
  background: #0066cc;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

.buy-now-btn {
  background: #f5f5f7;
  color: #1d1d1f;
  border: 1px solid #d2d2d7;
}

.buy-now-btn:hover {
  background: #e8e8ed;
  transform: translateY(-1px);
}

.btn-icon {
  fill: currentColor;
}

/* 产品标签 */
.product-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag {
  padding: 6px 12px;
  background: #f5f5f7;
  color: #424245;
  border-radius: 16px;
  font-size: 0.85rem;
  font-weight: 500;
}

/* 产品详细信息 */
.product-details-section {
  margin-bottom: 100px;
  border-top: 1px solid #d2d2d7;
  padding-top: 40px;
}

.detail-tabs {
  display: flex;
  gap: 40px;
  margin-bottom: 40px;
  border-bottom: 1px solid #d2d2d7;
}

.tab-button {
  padding: 16px 0;
  background: none;
  border: none;
  font-size: 1.1rem;
  font-weight: 600;
  color: #6e6e73;
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 2px solid transparent;
  position: relative;
}

.tab-button:hover {
  color: #1d1d1f;
}

.tab-button.active {
  color: #1d1d1f;
  border-bottom-color: #0071e3;
}

.tab-content {
  min-height: 300px;
}

.tab-panel {
  padding: 20px 0;
}

.tab-panel h3 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 24px;
  color: #1d1d1f;
}

.tab-panel p {
  line-height: 1.6;
  color: #424245;
  margin-bottom: 16px;
}

/* 规格表格 */
.specs-table {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.spec-row {
  display: flex;
  gap: 40px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.spec-key {
  width: 150px;
  font-weight: 500;
  color: #1d1d1f;
}

.spec-value {
  flex: 1;
  color: #424245;
}

/* 评论列表 */
.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.review-item {
  padding: 24px;
  background: #f5f5f7;
  border-radius: 12px;
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.reviewer-name {
  font-weight: 600;
  color: #1d1d1f;
}

.review-rating {
  display: flex;
  gap: 2px;
}

.star {
  color: #d2d2d7;
  font-size: 1.2rem;
}

.star.filled {
  color: #ffcc00;
}

.review-text {
  margin-bottom: 12px;
  line-height: 1.6;
  color: #424245;
}

.review-date {
  font-size: 0.9rem;
  color: #6e6e73;
}

/* 推荐产品 */
.product-recommendations {
  margin-top: 80px;
}

.section-title {
  text-align: center;
  font-size: 2.2rem;
  font-weight: 600;
  margin-bottom: 50px;
  color: #1d1d1f;
}

.recommendation-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}

.recommendation-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
}

.recommendation-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.recommendation-image-container {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.recommendation-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.recommendation-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.recommendation-card:hover .recommendation-overlay {
  opacity: 1;
}

.recommendation-card:hover .recommendation-image {
  transform: scale(1.05);
}

.quick-view {
  color: white;
  font-weight: 600;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.2);
  padding: 10px 20px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.recommendation-name {
  padding: 20px 20px 10px;
  font-size: 1.1rem;
  font-weight: 500;
  color: #1d1d1f;
  line-height: 1.3;
}

.recommendation-price {
  padding: 0 20px 20px;
  color: #6e6e73;
  font-weight: 500;
  font-size: 1rem;
}

/* 动画效果 */
.fade-in {
  animation: fadeIn 0.6s ease forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hover-scale {
  transition: transform 0.3s ease;
}

.hover-scale:hover {
  transform: translateY(-8px);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .product-content {
    gap: 60px;
  }
  
  .product-name {
    font-size: 2.4rem;
  }
}

@media (max-width: 768px) {
  .product-detail {
    padding: 20px 0 60px;
  }
  
  .breadcrumb {
    margin-bottom: 30px;
  }
  
  .product-content {
    grid-template-columns: 1fr;
    gap: 40px;
    margin-bottom: 60px;
  }
  
  .image-gallery {
    flex-direction: column-reverse;
  }
  
  .thumbnail-list {
    flex-direction: row;
    max-width: 100%;
    overflow-x: auto;
    padding-bottom: 10px;
  }
  
  .thumbnail-item {
    flex-shrink: 0;
  }
  
  .main-image {
    height: 400px;
  }
  
  .product-name {
    font-size: 2rem;
  }
  
  .specs-grid {
    grid-template-columns: 1fr;
  }
  
  .quantity-control {
    width: 100%;
    max-width: 150px;
  }
  
  .detail-tabs {
    gap: 20px;
    overflow-x: auto;
    padding-bottom: 10px;
  }
  
  .tab-button {
    white-space: nowrap;
  }
  
  .spec-row {
    flex-direction: column;
    gap: 8px;
  }
  
  .spec-key {
    width: 100%;
  }
  
  .recommendation-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
  
  .recommendation-image-container {
    height: 250px;
  }
}

@media (max-width: 480px) {
  .main-image {
    height: 300px;
  }
  
  .product-name {
    font-size: 1.8rem;
  }
  
  .product-content {
    gap: 30px;
  }
  
  .product-specs {
    padding: 16px;
  }
  
  .add-to-cart-btn,
  .buy-now-btn {
    padding: 12px 16px;
  }
  
  .recommendation-grid {
    grid-template-columns: 1fr;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .product-detail {
    background: var(--color-gray-200);
  }
  
  .breadcrumb a,
  .breadcrumb span {
    color: var(--color-gray-500);
  }
  
  .breadcrumb .current {
    color: var(--color-gray-900);
  }
  
  .main-image-container {
    background: var(--color-gray-300);
  }
  
  .thumbnail-item {
    background: var(--color-gray-200);
  }
  
  .product-name {
    color: var(--color-gray-900);
  }
  
  .product-price {
    color: var(--color-gray-500);
  }
  
  .product-description {
    color: var(--color-gray-600);
  }
  
  .product-specs {
    background: var(--color-gray-300);
  }
  
  .specs-title {
    color: var(--color-gray-900);
  }
  
  .spec-label {
    color: var(--color-gray-500);
  }
  
  .spec-value {
    color: var(--color-gray-800);
  }
  
  .section-title-small {
    color: var(--color-gray-900);
  }
  
  .quantity-control {
    background: var(--color-gray-100);
    border-color: var(--color-gray-400);
  }
  
  .quantity-btn {
    background: var(--color-gray-200);
    color: var(--color-gray-900);
  }
  
  .quantity-btn:hover:not(:disabled) {
    background: var(--color-gray-300);
  }
  
  .quantity-input {
    background: var(--color-gray-100);
    color: var(--color-gray-900);
  }
  
  .buy-now-btn {
    background: var(--color-gray-200);
    color: var(--color-gray-900);
    border-color: var(--color-gray-400);
  }
  
  .buy-now-btn:hover {
    background: var(--color-gray-300);
  }
  
  .tag {
    background: var(--color-gray-300);
    color: var(--color-gray-700);
  }
  
  .product-details-section {
    border-color: var(--color-gray-400);
  }
  
  .tab-button {
    color: var(--color-gray-500);
  }
  
  .tab-button:hover,
  .tab-button.active {
    color: var(--color-gray-900);
  }
  
  .tab-panel h3 {
    color: var(--color-gray-900);
  }
  
  .tab-panel p {
    color: var(--color-gray-600);
  }
  
  .specs-table {
    background: transparent;
  }
  
  .spec-row {
    border-color: var(--color-gray-700);
  }
  
  .spec-key {
    color: var(--color-gray-800);
  }
  
  .spec-value {
    color: var(--color-gray-600);
  }
  
  .review-item {
    background: var(--color-gray-300);
  }
  
  .reviewer-name {
    color: var(--color-gray-900);
  }
  
  .star {
    color: var(--color-gray-500);
  }
  
  .review-text {
    color: var(--color-gray-600);
  }
  
  .review-date {
    color: var(--color-gray-500);
  }
  
  .section-title {
    color: var(--color-gray-900);
  }
  
  .recommendation-card {
    background: var(--color-gray-100);
  }
  
  .recommendation-name {
    color: var(--color-gray-900);
  }
  
  .recommendation-price {
    color: var(--color-gray-500);
  }
}
</style>