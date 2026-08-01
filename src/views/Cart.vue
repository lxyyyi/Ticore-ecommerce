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
                <p class="product-price">${{ product.price }} USD</p>
              </router-link>
              <button class="add-to-cart" @click="addToCart(product)">Add to Bag</button>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="cart-content">
        <!-- Left: Cart Items -->
        <div class="cart-items">
          <!-- Select All Header -->
          <div class="cart-header">
            <label class="select-all">
              <input type="checkbox" v-model="selectAll">
              <span>Select All</span>
            </label>
            <span class="selected-count" v-if="selectedItems.length > 0">
              {{ selectedItems.length }} item{{ selectedItems.length > 1 ? 's' : '' }} selected
            </span>
          </div>

          <!-- Cart Item List -->
          <div class="cart-item" v-for="item in cartItems" :key="item.id">
            <!-- Checkbox -->
            <div class="item-checkbox">
              <input type="checkbox" v-model="selectedItems" :value="item.id">
            </div>

            <!-- Product Image -->
            <div class="item-image">
              <router-link :to="`/product/${item.id}`">
                <img :src="item.image" :alt="item.name">
              </router-link>
            </div>

            <!-- Product Info -->
            <div class="item-details">
              <h3 class="item-name">{{ item.name }}</h3>
              <div class="item-specs" v-if="item.series || item.capacity">
                <span v-if="item.series">{{ item.series.charAt(0).toUpperCase() + item.series.slice(1) }}</span>
                <span v-if="item.series && item.capacity" class="spec-sep">|</span>
                <span v-if="item.capacity">{{ item.capacity }}</span>
              </div>
              <p class="item-unit-price">${{ parseFloat(item.price).toFixed(2) }} each</p>
            </div>

            <!-- Quantity Controller -->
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

            <!-- Subtotal + Delete -->
            <div class="item-right">
              <div class="item-total">
                <p class="subtotal-price">${{ (parseFloat(item.price) * item.quantity).toFixed(2) }} USD</p>
              </div>
              <button class="remove-item" @click="removeItem(item.id)" aria-label="Remove item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 6h18"/>
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Remove Selected -->
          <button v-if="selectedItems.length > 0" class="remove-selected" @click="removeSelectedItems">
            Remove {{ selectedItems.length }} Selected Item{{ selectedItems.length > 1 ? 's' : '' }}
          </button>
        </div>
        
        <!-- Right: Order Summary -->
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
          <router-link to="/catalog" class="continue-shopping-btn">Continue Shopping</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getProductImage } from '../utils/productImages';

export default {
  name: 'Cart',
  data() {
    return {
      cartItems: [],
      selectedItems: [],
      recommendedProducts: [
        {
          id: 1,
          name: 'Striped Star Thermal Flask',
          price: 26.99,
          image: getProductImage('/images/products/product-1.jpg')
        },
        {
          id: 2,
          name: 'Fruit Party Straw Cup',
          price: 29.99,
          image: getProductImage('/images/products/product-2.jpg')
        },
        {
          id: 5,
          name: 'Ballet Lace Bow Thermal Flask',
          price: 27.99,
          image: getProductImage('/images/products/product-5.jpg')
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
      const cart = localStorage.getItem('cart')
      if (cart) {
        try {
          this.cartItems = (JSON.parse(cart) || []).map(item => ({ ...item, image: getProductImage(item.image) }))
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
      localStorage.setItem('cart', JSON.stringify(this.cartItems))
      this.$emit('update-cart')
      window.dispatchEvent(new Event('update-cart'))
    },
    addToCart(product) {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const existingItem = cart.find(item => item.id === product.id)
      if (existingItem) {
        existingItem.quantity++
      } else {
        cart.push({ ...product, quantity: 1 })
      }
      localStorage.setItem('cart', JSON.stringify(cart))
      this.loadCart()
      this.$emit('update-cart')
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

/* === Empty Cart === */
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
}

.empty-cart p {
  font-size: 1.1rem;
  color: #86868b;
  margin-bottom: 40px;
}

.empty-cart .continue-shopping {
  display: inline-block;
  padding: 16px 40px;
  background: #0071e3;
  color: white;
  text-decoration: none;
  border-radius: 980px;
  font-weight: 500;
  font-size: 1.1rem;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  margin-bottom: 60px;
  text-align: center;
}

.empty-cart .continue-shopping:hover {
  background: #0077ed;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

/* === Recommended Products === */
.recommended-products {
  margin-top: 60px;
}

.recommended-products h3 {
  font-size: 1.5rem;
  margin-bottom: 40px;
  color: #1d1d1f;
  font-weight: 500;
  text-align: center;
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
}

.product-price {
  padding: 0 20px 20px;
  color: #86868b;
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
  transition: all 0.3s ease;
}

.add-to-cart:hover {
  background: #0077ed;
}

/* === Cart Content Layout === */
.cart-content {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 50px;
  max-width: 1200px;
  margin: 0 auto;
}

/* === Cart Items (Left Panel) === */
.cart-items {
  background: white;
  border-radius: 12px;
  padding: 35px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

/* Select All Header */
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 10px;
}

.select-all {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 0.95rem;
  color: #1d1d1f;
  font-weight: 500;
}

.select-all input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #0071e3;
  cursor: pointer;
}

.selected-count {
  font-size: 0.85rem;
  color: #86868b;
  font-weight: 400;
}

/* === Cart Item Row === */
.cart-item {
  display: grid;
  grid-template-columns: auto 100px 1fr auto auto;
  align-items: center;
  gap: 20px;
  padding: 25px 0;
  border-bottom: 1px solid #f5f5f7;
  transition: background 0.3s ease;
}

.cart-item:last-of-type {
  border-bottom: none;
}

.cart-item:hover {
  background: rgba(0, 0, 0, 0.015);
}

/* Checkbox */
.item-checkbox input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #0071e3;
  cursor: pointer;
}

/* Product Image */
.item-image {
  width: 100px;
  height: 100px;
  border-radius: 10px;
  overflow: hidden;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.cart-item:hover .item-image img {
  transform: scale(1.05);
}

/* Product Details */
.item-details {
  min-width: 0;
}

.item-name {
  font-size: 1.05rem;
  font-weight: 500;
  color: #1d1d1f;
  margin-bottom: 6px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-specs {
  font-size: 0.85rem;
  color: #86868b;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.spec-sep {
  color: #d2d2d7;
}

.item-unit-price {
  font-size: 0.85rem;
  color: #aeaeb2;
}

/* Quantity Controller */
.item-quantity {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quantity-btn {
  width: 34px;
  height: 34px;
  border: 1.5px solid #d2d2d7;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #1d1d1f;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.quantity-btn:hover:not(:disabled) {
  background: #0071e3;
  border-color: #0071e3;
  color: white;
  transform: scale(1.08);
}

.quantity-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.quantity-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.quantity {
  min-width: 32px;
  text-align: center;
  font-weight: 600;
  color: #1d1d1f;
  font-size: 1rem;
}

/* Right Side: Subtotal + Delete */
.item-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  min-width: 110px;
}

.item-total {
  text-align: right;
}

.subtotal-price {
  font-weight: 700;
  color: #1d1d1f;
  font-size: 1.1rem;
}

/* Delete Icon Button */
.remove-item {
  background: none;
  border: none;
  color: #aeaeb2;
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.remove-item:hover {
  color: #ff3b30;
  background: rgba(255, 59, 48, 0.08);
  transform: scale(1.1);
}

.remove-item:active {
  transform: scale(0.95);
}

/* Remove Selected Button */
.remove-selected {
  margin-top: 20px;
  padding: 10px 20px;
  background: transparent;
  border: 1px solid #d2d2d7;
  color: #86868b;
  border-radius: 980px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.remove-selected:hover {
  background: #fff5f5;
  border-color: #ff3b30;
  color: #ff3b30;
}

/* === Order Summary (Right Panel) === */
.cart-summary {
  background: white;
  border-radius: 12px;
  padding: 35px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 120px;
  height: fit-content;
}

.cart-summary h3 {
  font-size: 1.3rem;
  margin-bottom: 25px;
  color: #1d1d1f;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  color: #86868b;
  font-size: 0.95rem;
}

.summary-item.discount span:last-child {
  color: #34c759;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid #f0f0f0;
  font-weight: 700;
  font-size: 1.3rem;
  color: #1d1d1f;
}

.checkout-btn {
  width: 100%;
  padding: 15px;
  background: #0071e3;
  color: white;
  border: none;
  border-radius: 980px;
  font-weight: 600;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  margin-top: 30px;
  text-align: center;
}

.checkout-btn:hover {
  background: #0077ed;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 113, 227, 0.35);
}

.checkout-btn:active {
  transform: translateY(0);
}

.continue-shopping-btn {
  display: block;
  width: 100%;
  padding: 15px;
  background: white;
  color: #1d1d1f;
  border: 1.5px solid #d2d2d7;
  border-radius: 980px;
  font-weight: 500;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  margin-top: 12px;
  text-align: center;
  text-decoration: none;
}

.continue-shopping-btn:hover {
  border-color: #0071e3;
  color: #0071e3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.15);
}

/* === Animations === */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 0.7; transform: translateY(0); }
}

/* === Responsive: Tablet & Mobile (<=992px) === */
@media (max-width: 992px) {
  .cart-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .cart-summary {
    position: static;
  }
}

/* === Responsive: Mobile (<=768px) === */
@media (max-width: 768px) {
  .cart {
    padding: 60px 0;
  }

  .page-title {
    font-size: 2rem;
    margin-bottom: 40px;
  }

  .cart-items {
    padding: 20px;
  }

  .cart-item {
    grid-template-columns: auto 80px 1fr;
    grid-template-rows: auto auto;
    gap: 12px 15px;
    padding: 20px 0;
  }

  /* Checkbox: top-left */
  .item-checkbox {
    grid-row: 1;
    grid-column: 1;
  }

  /* Image: middle-left */
  .item-image {
    width: 80px;
    height: 80px;
    grid-row: 1 / 3;
    grid-column: 2;
  }

  /* Details: top-right */
  .item-details {
    grid-row: 1;
    grid-column: 3;
  }

  .item-name {
    font-size: 0.95rem;
    white-space: normal;
  }

  /* Quantity: bottom-left, spanning under image */
  .item-quantity {
    grid-row: 2;
    grid-column: 3;
    justify-content: flex-start;
  }

  /* Right section: bottom full width */
  .item-right {
    grid-row: 3;
    grid-column: 1 / -1;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding-top: 10px;
    border-top: 1px solid #f5f5f7;
  }

  .item-total {
    text-align: left;
  }

  .subtotal-price {
    font-size: 1rem;
  }

  .remove-item {
    padding: 8px;
  }

  .cart-summary {
    padding: 25px;
  }

  .checkout-btn,
  .continue-shopping-btn {
    padding: 13px;
    font-size: 1rem;
  }

  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 30px;
  }
}

/* === Responsive: Small Mobile (<=480px) === */
@media (max-width: 480px) {
  .cart {
    padding: 40px 0;
  }

  .page-title {
    font-size: 1.8rem;
  }

  .cart-items {
    padding: 15px;
  }

  .cart-item {
    gap: 10px 12px;
    padding: 18px 0;
  }

  .item-image {
    width: 70px;
    height: 70px;
  }

  .item-name {
    font-size: 0.9rem;
  }

  .item-specs,
  .item-unit-price {
    font-size: 0.8rem;
  }

  .quantity-btn {
    width: 30px;
    height: 30px;
  }

  .quantity {
    min-width: 28px;
    font-size: 0.9rem;
  }

  .subtotal-price {
    font-size: 0.95rem;
  }

  .product-grid {
    grid-template-columns: 1fr;
  }
}

/* === Dark Mode Support === */
@media (prefers-color-scheme: dark) {
  .cart {
    background: #1c1c1e;
  }

  .page-title {
    color: #f5f5f7;
  }

  .cart-items,
  .cart-summary,
  .product-card {
    background: #2c2c2e;
  }

  .cart-item {
    border-bottom-color: #3a3a3c;
  }

  .item-name,
  .subtotal-price,
  .cart-summary h3,
  .summary-total {
    color: #f5f5f7;
  }

  .item-specs,
  .item-unit-price,
  .summary-item,
  .selected-count {
    color: #aeaeb2;
  }

  .quantity {
    color: #f5f5f7;
  }

  .quantity-btn {
    background: #3a3a3c;
    border-color: #48484a;
    color: #f5f5f7;
  }

  .select-all {
    color: #f5f5f7;
  }

  .continue-shopping-btn {
    background: #2c2c2e;
    color: #f5f5f7;
    border-color: #48484a;
  }
}
</style>
