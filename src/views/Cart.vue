<template>
  <div class="cart">
    <div class="container">
      <h1 class="page-title">Your Bag</h1>
      
      <div v-if="cartItems.length === 0" class="empty-cart">
        <div class="empty-cart-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 18C7 19.1046 6.10457 20 5 20C3.89543 20 3 19.1046 3 18C3 16.8954 3.89543 16 5 16C6.10457 16 7 16.8954 7 18Z" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M17 18C17 19.1046 16.1046 20 15 20C13.8954 20 13 19.1046 13 18C13 16.8954 13.8954 16 15 16C16.1046 16 17 16.8954 17 18Z" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3 6H21" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M16 6V4C16 3.46957 15.7893 2.96086 15.4142 2.58579C15.0391 2.21071 14.5304 2 14 2H10C9.46957 2 8.96086 2.21071 8.58579 2.58579C8.21071 2.96086 8 3.46957 8 4V6" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h2>Your bag is empty</h2>
        <p>Looks like you haven't added any items to your bag yet.</p>
        <router-link to="/catalog" class="continue-shopping">Continue Shopping</router-link>
        
        <div class="recommended-products">
          <h3>Recommended Products</h3>
          <div class="product-grid">
            <div class="product-card" v-for="product in recommendedProducts" :key="product.id">
              <router-link :to="`/product/${product.id}`" class="product-link">
                <div class="product-image-container">
                  <img :src="product.image" :alt="product.name" class="product-image">
                </div>
                <h4 class="product-name">{{ product.name }}</h4>
                <p class="product-price">{{ product.price }}</p>
              </router-link>
              <button class="add-to-cart" @click="addToCart(product)">Add to Bag</button>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="cart-content">
        <div class="cart-items">
          <div class="cart-header">
            <label class="select-all">
              <input type="checkbox" v-model="selectAll" @change="toggleSelectAll">
              <span>{{ selectAll ? 'Deselect All' : 'Select All' }}</span>
            </label>
            <span class="selected-count">{{ selectedItems.length }} items selected</span>
          </div>
          
          <div class="cart-item" v-for="item in cartItems" :key="item.id">
            <div class="item-checkbox">
              <input type="checkbox" v-model="selectedItems" :value="item.id">
            </div>
            <div class="item-image">
              <router-link :to="`/product/${item.id}`">
                <img :src="item.image" :alt="item.name">
              </router-link>
            </div>
            <div class="item-details">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-price">${{ parseFloat(item.price).toFixed(2) }} USD</p>
              <div class="item-specs" v-if="item.series || item.capacity">
                <span>{{ item.series?.charAt(0).toUpperCase() + item.series?.slice(1) }}</span>
                <span v-if="item.series && item.capacity">|</span>
                <span>{{ item.capacity }}</span>
              </div>
              <div class="item-quantity">
                <button class="quantity-btn" @click="updateQuantity(item.id, item.quantity - 1)" :disabled="item.quantity <= 1">
                  <svg width="12" height="2" viewBox="0 0 12 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="12" height="2" rx="1" fill="currentColor"/>
                  </svg>
                </button>
                <span class="quantity">{{ item.quantity }}</span>
                <button class="quantity-btn" @click="updateQuantity(item.id, item.quantity + 1)">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2V10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    <path d="M2 6H10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="item-total">
              <p>${{ (parseFloat(item.price) * item.quantity).toFixed(2) }} USD</p>
            </div>
            <button class="remove-item" @click="removeItem(item.id)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 6h18"/>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
              </svg>
            </button>
          </div>
          
          <button v-if="selectedItems.length > 0" class="remove-selected" @click="removeSelectedItems">
            Remove {{ selectedItems.length }} Selected Items
          </button>
        </div>
        
        <div class="cart-summary">
          <h3>Order Summary</h3>
          <div class="summary-item">
            <span>Subtotal</span>
            <span>${{ subtotal.toFixed(2) }} USD</span>
          </div>
          <div class="summary-item">
            <span>Shipping</span>
            <span>{{ shipping === 0 ? 'Free' : '$' + shipping.toFixed(2) + ' USD' }}</span>
          </div>
          <div class="summary-item discount" v-if="discount > 0">
            <span>Discount</span>
            <span>-${{ discount.toFixed(2) }} USD</span>
          </div>
          <div class="summary-item">
            <span>Tax</span>
            <span>${{ tax.toFixed(2) }} USD</span>
          </div>
          <div class="summary-total">
            <span>Total</span>
            <span>${{ total.toFixed(2) }} USD</span>
          </div>
          <button class="checkout-btn" @click="proceedToCheckout">Check Out</button>
          <router-link to="/catalog" class="continue-shopping">Continue Shopping</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Cart',
  data() {
    return {
      cartItems: [],
      selectedItems: [],
      recommendedProducts: [
        {
          id: 1,
          name: '50OZ MEDITERRANEAN WINE CHILLER',
          price: 39.99,
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20mediterranean%20style%20retro%20design&image_size=square'
        },
        {
          id: 2,
          name: '24OZ MEDITERRANEAN STYLE BOTTLE',
          price: 32.99,
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%20mediterranean%20style%20retro%20design&image_size=square'
        },
        {
          id: 5,
          name: '50OZ ASHSTONE WINE CHILLER',
          price: 39.99,
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20ashstone%20style%20modern%20design&image_size=square'
        }
      ],
      currency: 'USD',
      currencies: {
        USD: 1,
        SGD: 1.35
      }
    }
  },
  computed: {
    subtotal() {
      return this.cartItems.reduce((total, item) => {
        const price = parseFloat(item.price) || parseFloat(item.price?.replace(/[^0-9.]/g, '')) || 0
        return total + (price * item.quantity)
      }, 0)
    },
    shipping() {
      return this.subtotal >= 50 ? 0 : 5.99
    },
    discount() {
      return this.subtotal >= 100 ? 10 : 0
    },
    tax() {
      return this.subtotal * 0.08
    },
    total() {
      return this.subtotal + this.shipping + this.tax - this.discount
    },
    selectAll: {
      get() {
        return this.cartItems.length > 0 && this.cartItems.every(item => this.selectedItems.includes(item.id))
      },
      set(value) {
        this.selectedItems = value ? this.cartItems.map(item => item.id) : []
      }
    }
  },
  mounted() {
    this.loadCart()
  },
  methods: {
    loadCart() {
      // 直接从本地存储加载购物车数据
      const cart = localStorage.getItem('cart')
      if (cart) {
        try {
          this.cartItems = JSON.parse(cart) || []
        } catch (error) {
          console.error('Error parsing cart data:', error)
          this.cartItems = []
        }
      } else {
        this.cartItems = []
      }
    },
    updateQuantity(id, quantity) {
      if (quantity < 0) return
      
      const item = this.cartItems.find(item => item.id === id)
      if (item) {
        if (quantity === 0) {
          // 数量为0时移除商品
          this.removeItem(id)
        } else {
          item.quantity = quantity
          this.saveCart()
        }
      }
    },
    removeItem(id) {
      this.cartItems = this.cartItems.filter(item => item.id !== id)
      this.selectedItems = this.selectedItems.filter(itemId => itemId !== id)
      this.saveCart()
    },
    toggleSelectAll() {
      this.selectAll = !this.selectAll
    },
    removeSelectedItems() {
      this.cartItems = this.cartItems.filter(item => !this.selectedItems.includes(item.id))
      this.selectedItems = []
      this.saveCart()
    },
    saveCart() {
      // 保存到本地存储
      localStorage.setItem('cart', JSON.stringify(this.cartItems))
      // 触发购物车数量更新
      this.$emit('update-cart')
      // 触发全局事件
      window.dispatchEvent(new Event('update-cart'))
    },
    addToCart(product) {
      // 获取当前购物车
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      
      // 检查商品是否已在购物车中
      const existingItem = cart.find(item => item.id === product.id)
      
      if (existingItem) {
        // 增加数量
        existingItem.quantity++
      } else {
        // 添加新商品
        cart.push({
          ...product,
          quantity: 1
        })
      }
      
      // 保存到localStorage
      localStorage.setItem('cart', JSON.stringify(cart))
      
      // 重新加载购物车
      this.loadCart()
      
      // 触发购物车数量更新
      this.$emit('update-cart')
      
      // 使用 Toast 提示
      if (window.showToast) {
        window.showToast(`${product.name} added to cart!`, 'success', 3000)
      } else {
        alert('Added to cart!')
      }
    },
    changeCurrency(currency) {
      this.currency = currency
    },
    proceedToCheckout() {
      // 跳转到结算页面
      this.$router.push('/checkout')
    }
  }
}
</script>

<style scoped>
.cart {
  padding: 80px 0;
  min-height: 80vh;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 60px;
  color: #1d1d1f;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.empty-cart {
  text-align: center;
  padding: 80px 0;
  max-width: 600px;
  margin: 0 auto;
}

.empty-cart-icon {
  margin-bottom: 30px;
  opacity: 0.7;
  animation: fadeIn 0.6s ease-in-out;
}

.empty-cart h2 {
  font-size: 1.8rem;
  margin-bottom: 15px;
  color: #1d1d1f;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.empty-cart p {
  font-size: 1.1rem;
  color: #86868b;
  margin-bottom: 40px;
  line-height: 1.5;
}

.continue-shopping {
  display: inline-block;
  padding: 16px;
  background: #0071e3;
  color: white;
  text-decoration: none;
  border-radius: 980px;
  font-weight: 500;
  font-size: 1.1rem;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  margin-bottom: 60px;
  min-width: 200px;
  text-align: center;
}

.continue-shopping:hover {
  background: #0077ed;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

.recommended-products {
  margin-top: 60px;
}

.recommended-products h3 {
  font-size: 1.5rem;
  margin-bottom: 40px;
  color: #1d1d1f;
  font-weight: 500;
  text-align: center;
  letter-spacing: -0.01em;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 40px;
}

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1);
}

.product-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.product-image-container {
  position: relative;
  overflow: hidden;
  padding-top: 100%;
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-name {
  padding: 20px 20px 10px;
  font-size: 1rem;
  font-weight: 500;
  color: #1d1d1f;
  text-align: center;
  line-height: 1.4;
}

.product-price {
  padding: 0 20px 20px;
  color: #86868b;
  font-weight: 400;
  text-align: center;
  font-size: 0.95rem;
}

.add-to-cart {
  width: 100%;
  padding: 12px;
  background: #0071e3;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  border-radius: 0;
}

.add-to-cart:hover {
  background: #0077ed;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 60px;
  max-width: 1200px;
  margin: 0 auto;
}

.cart-items {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.cart-item {
  display: grid;
  grid-template-columns: 140px 1fr 120px;
  gap: 30px;
  padding: 30px 0;
  border-bottom: 1px solid #f5f5f7;
  transition: all 0.3s ease;
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item:hover {
  background: rgba(0, 0, 0, 0.01);
  transform: translateX(5px);
}

.item-image {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

.item-image img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.cart-item:hover .item-image img {
  transform: scale(1.05);
}

.item-details h3 {
  font-size: 1.1rem;
  margin-bottom: 12px;
  color: #1d1d1f;
  font-weight: 500;
  line-height: 1.4;
}

.item-price {
  color: #86868b;
  margin-bottom: 20px;
  font-size: 0.95rem;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.quantity-btn {
  width: 36px;
  height: 36px;
  border: 1px solid #d2d2d7;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #1d1d1f;
  transition: all 0.3s ease;
}

.quantity-btn:hover:not(:disabled) {
  background: #f5f5f7;
  border-color: #1d1d1f;
}

.quantity-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.quantity {
  min-width: 40px;
  text-align: center;
  font-weight: 500;
  color: #1d1d1f;
}

.remove-item {
  background: rgba(255, 59, 48, 0.08);
  border: 1px solid rgba(255, 59, 48, 0.3);
  color: #ff3b30;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.3s ease;
  padding: 8px 16px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.remove-item:hover {
  background: rgba(255, 59, 48, 0.15);
  border-color: rgba(255, 59, 48, 0.5);
  color: #ff3b30;
  transform: translateY(-1px);
}

.item-total {
  text-align: right;
  font-weight: 600;
  color: #1d1d1f;
  font-size: 1.1rem;
  align-self: center;
}

.cart-summary {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 120px;
}

.cart-summary h3 {
  font-size: 1.3rem;
  margin-bottom: 30px;
  color: #1d1d1f;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  color: #86868b;
  font-size: 0.95rem;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
  padding-top: 30px;
  border-top: 1px solid #f5f5f7;
  font-weight: 600;
  font-size: 1.2rem;
  color: #1d1d1f;
}

.checkout-btn,
.cart-summary .continue-shopping {
  width: 100%;
  padding: 16px;
  background: #0071e3;
  color: white;
  border: none;
  border-radius: 980px;
  font-weight: 500;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  margin-top: 40px;
  margin-bottom: 20px;
  text-align: center;
  display: block;
  text-decoration: none;
}

.checkout-btn:hover,
.cart-summary .continue-shopping:hover {
  background: #0077ed;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 0.7;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .cart {
    padding: 60px 0;
  }
  
  .page-title {
    font-size: 2rem;
    margin-bottom: 40px;
  }
  
  .empty-cart {
    padding: 60px 0;
  }
  
  .cart-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .cart-items {
    padding: 30px;
  }
  
  .cart-item {
    grid-template-columns: 100px 1fr;
    gap: 20px;
    padding: 20px 0;
  }
  
  .item-total {
    grid-column: 2;
    text-align: left;
    margin-top: 15px;
  }
  
  .cart-summary {
    position: static;
    padding: 30px;
  }
  
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 30px;
  }
  
  .continue-shopping {
    padding: 12px 24px;
    font-size: 0.9rem;
  }
  
  .checkout-btn {
    padding: 14px;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .cart {
    padding: 40px 0;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .cart-items {
    padding: 20px;
  }
  
  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 15px;
  }
  
  .item-image img {
    height: 100px;
  }
  
  .item-details h3 {
    font-size: 1rem;
  }
  
  .product-grid {
    grid-template-columns: 1fr;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .cart {
    background: var(--color-gray-200);
  }
  
  .page-title {
    color: var(--color-gray-900);
  }
  
  .empty-cart h2,
  .empty-cart .product-name,
  .empty-cart .recommended-products h3 {
    color: var(--color-gray-900);
  }
  
  .empty-cart p,
  .empty-cart .product-price {
    color: var(--color-gray-500);
  }
  
  .cart-content {
    background: transparent;
  }
  
  .cart-items,
  .cart-summary,
  .product-card {
    background: var(--color-gray-100);
  }
  
  .cart-item {
    border-bottom-color: var(--color-gray-300);
  }
  
  .item-details h3,
  .item-total,
  .quantity,
  .cart-summary h3,
  .summary-total {
    color: var(--color-gray-900);
  }
  
  .item-price,
  .summary-item {
    color: var(--color-gray-500);
  }
  
  .quantity-btn {
    background: var(--color-gray-200);
    border-color: var(--color-gray-400);
    color: var(--color-gray-900);
  }
  
  .quantity-btn:hover:not(:disabled) {
    background: var(--color-gray-300);
  }
  
  .cart-item:hover {
    background: rgba(255, 255, 255, 0.02);
  }
}
</style>