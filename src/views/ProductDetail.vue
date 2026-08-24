<template>
  <div class="product-detail">
    <div class="container">
      <nav class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span class="breadcrumb-sep">/</span>
        <router-link :to="`/catalog?series=${product.series}`">{{ product.series || 'Products' }}</router-link>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">{{ product.name }}</span>
      </nav>
    </div>

    <div class="container">
      <div class="product-layout">
        <div class="product-gallery">
          <div class="main-image-card">
            <img
              :src="productImages[selectedImage]"
              :alt="product.name"
              class="main-image"
              fetchpriority="high"
              width="600"
              height="600"
            >
          </div>
          <div class="thumbnail-strip">
            <div
              v-for="(image, index) in productImages"
              :key="index"
              class="thumb-item"
              :class="{ active: selectedImage === index }"
              @click="selectedImage = index"
            >
              <img :src="image" :alt="`${product.name} ${index + 1}`" class="thumb-img" loading="lazy" width="80" height="80">
            </div>
          </div>
        </div>

        <div class="product-info">
          <span class="series-tag" v-if="product.series">
            {{ product.series.charAt(0).toUpperCase() + product.series.slice(1) }}
          </span>

          <h1 class="product-name">{{ product.name }}</h1>

          <p class="product-price">
            <span class="price-amount">${{ product.price }}</span>
            <span class="price-currency">USD</span>
          </p>

          <div class="product-description">
            <p>{{ product.description || 'No description available' }}</p>
          </div>

          <div class="info-specs">
            <div class="info-spec-item">
              <div class="spec-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                </svg>
              </div>
              <div class="spec-content">
                <span class="spec-label">Volume / Capacity</span>
                <span class="spec-value">{{ product.capacity || 'N/A' }}</span>
              </div>
            </div>
            <div class="info-spec-item">
              <div class="spec-icon-wrap">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div class="spec-content">
                <span class="spec-label">Material</span>
                <span class="spec-value">{{ product.material || '316 Stainless Steel' }}</span>
              </div>
            </div>
          </div>

          <div class="quantity-row">
            <span class="quantity-label">Quantity</span>
            <div class="quantity-control">
              <button class="qty-btn" @click="decreaseQuantity" :disabled="quantity <= 1">
                <svg viewBox="0 0 24 24" width="16" height="16"><path d="M19 13H5v-2h14v2z"/></svg>
              </button>
              <input type="number" v-model.number="quantity" min="1" class="qty-input">
              <button class="qty-btn" @click="increaseQuantity">
                <svg viewBox="0 0 24 24" width="16" height="16"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
              </button>
            </div>
          </div>

          <div class="action-buttons">
            <button class="btn-add-cart" @click="addToCart">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
              Add to Cart
            </button>
            <button class="btn-buy-now" @click="buyNow">
              Buy Now
            </button>
          </div>

          <div class="trust-badges">
            <span class="trust-badge">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              Free Shipping
            </span>
            <span class="trust-badge">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
              30-Day Returns
            </span>
            <span class="trust-badge">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
              1-Year Warranty
            </span>
          </div>
        </div>
      </div>

      <div class="tabs-section">
        <div class="tab-nav">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            class="tab-btn"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            {{ tab.name }}
          </button>
        </div>

        <div class="tab-panels">
          <div v-if="activeTab === 'description'" class="tab-panel">
            <h3>Product Description</h3>
            <p class="lead">{{ product.longDescription || product.description || 'No detailed description available' }}</p>
            <p>Our premium products are crafted with meticulous attention to detail, using only the finest materials. Each piece is designed to elevate your experience and become a cherished part of your daily routine.</p>
          </div>

          <div v-if="activeTab === 'specifications'" class="tab-panel">
            <h3>Specifications</h3>
            <div class="spec-grid">
              <div class="spec-item-card">
                <div class="spec-item-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div class="spec-item-body">
                  <span class="spec-item-label">Material</span>
                  <span class="spec-item-value">{{ product.material || 'Stainless Steel' }}</span>
                </div>
              </div>
              <div class="spec-item-card">
                <div class="spec-item-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                </div>
                <div class="spec-item-body">
                  <span class="spec-item-label">Capacity</span>
                  <span class="spec-item-value">{{ product.capacity || 'N/A' }}</span>
                </div>
              </div>
              <div class="spec-item-card">
                <div class="spec-item-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>
                </div>
                <div class="spec-item-body">
                  <span class="spec-item-label">Dimensions</span>
                  <span class="spec-item-value">{{ product.dimensions || 'N/A' }}</span>
                </div>
              </div>
              <div class="spec-item-card">
                <div class="spec-item-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                </div>
                <div class="spec-item-body">
                  <span class="spec-item-label">Weight</span>
                  <span class="spec-item-value">{{ product.weight || 'N/A' }}</span>
                </div>
              </div>
              <div class="spec-item-card">
                <div class="spec-item-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </div>
                <div class="spec-item-body">
                  <span class="spec-item-label">Color</span>
                  <span class="spec-item-value">{{ product.color || 'Silver' }}</span>
                </div>
              </div>
              <div class="spec-item-card">
                <div class="spec-item-icon">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div class="spec-item-body">
                  <span class="spec-item-label">Care</span>
                  <span class="spec-item-value">{{ product.care || 'Hand wash recommended' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'care'" class="tab-panel">
            <h3>Care Instructions</h3>
            <div class="care-list">
              <div class="care-item">
                <div class="care-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                </div>
                <div class="care-body">
                  <h4>Hand Wash Only</h4>
                  <p>{{ product.care || 'Hand wash with mild soap and warm water. Avoid using harsh detergents or abrasive sponges.' }}</p>
                </div>
              </div>
              <div class="care-item">
                <div class="care-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <div class="care-body">
                  <h4>Drying</h4>
                  <p>After washing, dry thoroughly with a soft cloth. Do not tumble dry or expose to direct sunlight.</p>
                </div>
              </div>
              <div class="care-item">
                <div class="care-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>
                </div>
                <div class="care-body">
                  <h4>Temperature</h4>
                  <p>Do not use for hot beverages above 140°F (60°C). Allow hot liquids to cool before pouring.</p>
                </div>
              </div>
              <div class="care-item">
                <div class="care-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>
                </div>
                <div class="care-body">
                  <h4>Storage</h4>
                  <p>Store in a cool, dry place. Avoid prolonged contact with acidic or corrosive substances.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="related-section">
        <h2 class="section-title">You may also like</h2>
        <div class="related-grid">
          <router-link
            v-for="(recProduct, index) in recommendedProducts"
            :key="recProduct.id"
            :to="`/product/${recProduct.id}`"
            class="related-card"
          >
            <div class="related-image-wrap">
              <img :src="recProduct.image" :alt="recProduct.name" class="related-image" loading="lazy">
            </div>
            <div class="related-info">
              <h3 class="related-name">{{ recProduct.name }}</h3>
              <p class="related-price">${{ recProduct.price }} USD</p>
            </div>
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import request from '../api/config'
import { getProductImage } from '../utils/productImages'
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
        { id: 'care', name: 'Care Instructions' }
      ]
    }
  },
  watch: {
    '$route.params.id'() {
      console.log('🔄 路由参数变化，重新加载商品:', this.$route.params.id)
      this.loadProduct()
      this.loadRecommendedProducts()
      // 滚动到顶部
      window.scrollTo(0, 0)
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
        const response = await request(`/api/products/${productId}`)
        const data = await response.json()
        // 转换图片路径
        if (data.image) {
          data.image = getProductImage(data.image)
        }
        this.product = data
        this.generateProductImages(data.image)
        console.log('✅ 商品加载成功:', data.name, '图片:', data.image)
      } catch (error) {
        console.error('Error loading product:', error)
        const fallbackProduct = {
          id: productId,
          name: 'Striped Star Thermal Flask',
          price: '26.99',
          image: getProductImage('/images/products/product-1.jpg'),
          description: 'Blue and white vertical stripes with fresh star pattern, comes with carry strap.',
          longDescription: 'Our Striped Star Thermal Flask features a refreshing blue and white striped design with star patterns. Made from 316 food-grade stainless steel with double-wall vacuum insulation, it keeps your drinks cold for 24 hours and hot for 12 hours. The included carry strap makes it perfect for on-the-go hydration.',
          series: 'summer-cool',
          capacity: '16oz',
          category: 'tumbler',
          stock: 100,
          material: '316 Stainless Steel',
          color: 'Blue White Striped',
          dimensions: '3 x 3 x 8 inches',
          weight: '0.8 lbs',
          care: 'Hand wash recommended'
        }
        this.product = fallbackProduct
        this.generateProductImages(fallbackProduct.image)
      }
    },
    generateProductImages(mainImage) {
      this.productImages = [
        mainImage,
        mainImage,
        mainImage,
        mainImage
      ]
    },
    async loadRecommendedProducts() {
      try {
        const response = await request('/api/products')
        const data = await response.json()
        this.recommendedProducts = data
          .filter(p => p.id !== parseInt(this.$route.params.id))
          .sort(() => 0.5 - Math.random())
          .slice(0, 4)
          .map(p => ({
            ...p,
            image: getProductImage(p.image)
          }))
        console.log('✅ 推荐商品加载成功:', this.recommendedProducts.map(p => ({ id: p.id, name: p.name, image: p.image })))
      } catch (error) {
        console.error('Error loading recommended products:', error)
        this.recommendedProducts = [
          {
            id: 2,
            name: 'Fruit Party Straw Cup',
            price: '29.99',
            image: getProductImage('/images/products/product-2.jpg')
          },
          {
            id: 3,
            name: 'Hot Girl Large Thermal Flask',
            price: '34.99',
            image: getProductImage('/images/products/product-3.jpg')
          },
          {
            id: 5,
            name: 'Ballet Lace Bow Thermal Flask',
            price: '27.99',
            image: getProductImage('/images/products/product-5.jpg')
          },
          {
            id: 6,
            name: 'Cute Bunny Bow Thermal Flask',
            price: '24.99',
            image: getProductImage('/images/products/product-6.jpg')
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
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const existingItem = cart.find(item => item.id === this.product.id)
      if (existingItem) {
        existingItem.quantity += this.quantity
      } else {
        cart.push({
          ...this.product,
          quantity: this.quantity
        })
      }
      localStorage.setItem('cart', JSON.stringify(cart))
      this.$emit('update-cart')
      window.dispatchEvent(new Event('update-cart'))
      alert('Added to cart!')
    },
    buyNow() {
      const cart = [{
        ...this.product,
        quantity: this.quantity
      }]
      localStorage.setItem('cart', JSON.stringify(cart))
      this.$emit('update-cart')
      window.dispatchEvent(new Event('update-cart'))
      this.$router.push('/checkout')
    }
  }
}
</script>

<style scoped>
.product-detail {
  padding: var(--space-2xl) 0 var(--space-4xl);
  background: var(--color-bg);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-3xl);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  font-weight: var(--weight-medium);
}

.breadcrumb a {
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-base);
}

.breadcrumb a:hover {
  color: var(--color-primary);
}

.breadcrumb-sep {
  color: var(--color-text-tertiary);
  opacity: 0.6;
}

.breadcrumb-current {
  color: var(--color-text-primary);
  font-weight: var(--weight-semibold);
}

.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4xl);
  margin-bottom: var(--space-5xl);
  align-items: start;
}

.product-gallery {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.main-image-card {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--color-surface-alt);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-base);
}

.main-image-card:hover {
  box-shadow: var(--shadow-md);
}

.main-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.main-image-card:hover .main-image {
  transform: scale(1.02);
}

.thumbnail-strip {
  display: flex;
  gap: var(--space-md);
}

.thumb-item {
  flex: 1;
  aspect-ratio: 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  border: 2px solid var(--color-border);
  background: var(--color-surface);
  transition: all var(--transition-base);
}

.thumb-item:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.thumb-item.active {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-50);
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-info {
  padding: var(--space-md) 0;
}

.series-tag {
  display: inline-flex;
  align-items: center;
  padding: var(--space-xs) var(--space-md);
  background: var(--color-primary-50);
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-semibold);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: var(--space-lg);
}

.product-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  line-height: var(--line-height-tight);
  letter-spacing: -0.02em;
  margin-bottom: var(--space-md);
}

.product-price {
  font-family: var(--font-heading);
  display: flex;
  align-items: baseline;
  gap: var(--space-xs);
  margin-bottom: var(--space-xl);
}

.price-amount {
  font-size: var(--font-size-3xl);
  font-weight: var(--weight-bold);
  color: var(--color-primary);
}

.price-currency {
  font-size: var(--font-size-base);
  font-weight: var(--weight-medium);
  color: var(--color-text-tertiary);
}

.product-description {
  margin-bottom: var(--space-xl);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  font-size: var(--font-size-lg);
}

.product-description p {
  margin: 0;
}

.info-specs {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
  padding: var(--space-lg);
  background: var(--color-surface-alt);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-light);
}

.info-spec-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.spec-icon-wrap {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-50);
  color: var(--color-primary);
  border-radius: var(--radius-lg);
  flex-shrink: 0;
}

.spec-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.spec-label {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.spec-value {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
}

.quantity-row {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  margin-bottom: var(--space-xl);
}

.quantity-label {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
}

.quantity-control {
  display: flex;
  align-items: center;
  background: var(--color-surface);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: border-color var(--transition-base), box-shadow var(--transition-base);
}

.quantity-control:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-50);
}

.qty-btn {
  width: 44px;
  height: 44px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: all var(--transition-base);
}

.qty-btn:hover:not(:disabled) {
  background: var(--color-primary-50);
  color: var(--color-primary);
}

.qty-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.qty-input {
  width: 60px;
  height: 44px;
  padding: 0 var(--space-sm);
  text-align: center;
  border: none;
  border-left: 1.5px solid var(--color-border);
  border-right: 1.5px solid var(--color-border);
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  background: transparent;
}

.qty-input:focus {
  outline: none;
}

.action-buttons {
  display: flex;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.btn-add-cart {
  flex: 1;
  padding: var(--space-md) var(--space-xl);
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.3);
  transition: all var(--transition-base);
}

.btn-add-cart:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(245, 166, 35, 0.4);
}

.btn-add-cart:active {
  transform: translateY(-1px);
}

.btn-buy-now {
  flex: 1;
  padding: var(--space-md) var(--space-xl);
  background: var(--color-surface);
  color: var(--color-primary);
  border: 1.5px solid var(--color-primary);
  border-radius: var(--radius-lg);
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-base);
}

.btn-buy-now:hover {
  transform: translateY(-3px);
  background: var(--color-primary-50);
  box-shadow: var(--shadow-sm);
}

.btn-buy-now:active {
  transform: translateY(-1px);
}

.trust-badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.trust-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: var(--space-xs) var(--space-md);
  background: var(--color-surface-alt);
  color: var(--color-text-secondary);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-medium);
}

.tabs-section {
  margin-bottom: var(--space-5xl);
}

.tab-nav {
  display: flex;
  gap: var(--space-2xl);
  border-bottom: 1.5px solid var(--color-border);
  margin-bottom: var(--space-2xl);
}

.tab-btn {
  padding: var(--space-md) 0;
  background: none;
  border: none;
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-tertiary);
  cursor: pointer;
  position: relative;
  transition: color var(--transition-base);
}

.tab-btn::after {
  content: '';
  position: absolute;
  bottom: -1.5px;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--color-primary);
  border-radius: 3px 3px 0 0;
  transform: scaleX(0);
  transition: transform var(--transition-base);
}

.tab-btn:hover {
  color: var(--color-text-primary);
}

.tab-btn.active {
  color: var(--color-text-primary);
}

.tab-btn.active::after {
  transform: scaleX(1);
}

.tab-panels {
  min-height: 300px;
}

.tab-panel {
  padding: var(--space-lg) 0;
}

.tab-panel h3 {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-lg);
}

.tab-panel .lead {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-md);
}

.tab-panel p {
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-md);
}

.spec-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.spec-item-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-base);
}

.spec-item-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.spec-item-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-50);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.spec-item-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.spec-item-label {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.spec-item-value {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
}

.care-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
}

.care-item {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-base);
}

.care-item:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-sm);
}

.care-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-mint);
  color: #388E3C;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.care-body h4 {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: 4px;
}

.care-body p {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
  margin: 0;
}

.related-section {
  margin-top: var(--space-4xl);
}

.section-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--space-3xl);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xl);
}

.related-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  color: inherit;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  display: block;
}

.related-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.related-image-wrap {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--color-surface-alt);
}

.related-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.related-card:hover .related-image {
  transform: scale(1.05);
}

.related-info {
  padding: var(--space-md) var(--space-md) var(--space-lg);
}

.related-name {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  line-height: 1.4;
  margin-bottom: var(--space-xs);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.related-price {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: var(--weight-bold);
  color: var(--color-primary);
  margin: 0;
}

@media (max-width: 1024px) {
  .product-layout {
    gap: var(--space-2xl);
  }

  .product-name {
    font-size: var(--font-size-3xl);
  }

  .related-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .spec-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .product-detail {
    padding: var(--space-lg) 0 var(--space-3xl);
  }

  .breadcrumb {
    margin-bottom: var(--space-xl);
  }

  .product-layout {
    grid-template-columns: 1fr;
    gap: var(--space-2xl);
    margin-bottom: var(--space-3xl);
  }

  .product-gallery {
    order: -1;
  }

  .thumbnail-strip {
    overflow-x: auto;
    scrollbar-width: thin;
    padding-bottom: var(--space-xs);
  }

  .thumb-item {
    flex: 0 0 auto;
    width: 72px;
    height: 72px;
  }

  .product-name {
    font-size: var(--font-size-2xl);
  }

  .action-buttons {
    flex-direction: column;
  }

  .btn-add-cart,
  .btn-buy-now {
    width: 100%;
  }

  .tab-nav {
    gap: var(--space-lg);
    overflow-x: auto;
    white-space: nowrap;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .tab-nav::-webkit-scrollbar {
    display: none;
  }

  .tab-btn {
    white-space: nowrap;
    flex-shrink: 0;
    font-size: var(--font-size-sm);
  }

  .spec-grid {
    grid-template-columns: 1fr;
  }

  .care-list {
    grid-template-columns: 1fr;
  }

  .related-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-md);
  }

  .section-title {
    font-size: var(--font-size-2xl);
  }
}

@media (max-width: 480px) {
  .product-name {
    font-size: var(--font-size-xl);
  }

  .price-amount {
    font-size: var(--font-size-2xl);
  }

  .product-description {
    font-size: var(--font-size-base);
  }

  .info-specs {
    padding: var(--space-md);
  }

  .quantity-row {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-sm);
  }

  .quantity-control {
    width: 100%;
    max-width: 180px;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }

  .main-image {
    aspect-ratio: 4/3;
  }
}
</style>