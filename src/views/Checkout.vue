<template>
  <div class="checkout">
    <div class="container">
      <h1 class="page-title">Checkout</h1>
      
      <div class="checkout-content">
        <div class="checkout-form">
          <div class="form-section">
            <h2>Contact</h2>
            <div class="form-group">
              <label>Email or mobile phone number</label>
              <input type="email" v-model="contact.email" placeholder="Email or mobile phone number">
            </div>
          </div>
          
          <div class="form-section">
            <h2>Delivery</h2>
            <div class="form-group">
              <label>Country/Region</label>
              <select v-model="delivery.country" @change="updateCurrency">
                <option value="Singapore">Singapore</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Australia">Australia</option>
              </select>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>First name (optional)</label>
                <input type="text" v-model="delivery.firstName" placeholder="First name">
              </div>
              <div class="form-group">
                <label>Last name</label>
                <input type="text" v-model="delivery.lastName" placeholder="Last name" required>
              </div>
            </div>
            <div class="form-group">
              <label>Address</label>
              <input type="text" v-model="delivery.address" placeholder="Address" required>
            </div>
            <div class="form-group">
              <label>Apartment, suite, etc. (optional)</label>
              <input type="text" v-model="delivery.apartment" placeholder="Apartment, suite, etc.">
            </div>
            <div class="form-group">
              <label>Postal code</label>
              <input type="text" v-model="delivery.postalCode" placeholder="Postal code" required>
            </div>
            <div class="form-group">
              <input type="checkbox" id="save-info" v-model="saveInfo">
              <label for="save-info">Save this information for next time</label>
            </div>
          </div>
          
          <div class="form-section">
            <h2>Shipping method</h2>
            <div class="shipping-method">
              <p>Enter your shipping address to view available shipping methods.</p>
            </div>
          </div>
          
          <div class="form-section">
            <h2>Payment</h2>
            <p>All transactions are secure and encrypted.</p>
            <div class="payment-method">
              <div class="payment-option">
                <input type="radio" id="credit-card" v-model="payment.method" value="credit-card">
                <label for="credit-card">Credit Card</label>
              </div>
              <div class="payment-option">
                <input type="radio" id="paypal" v-model="payment.method" value="paypal">
                <label for="paypal">PayPal</label>
              </div>
            </div>
          </div>
        </div>
        
        <div class="order-summary">
          <h2>Order Summary</h2>
          <div class="summary-items">
            <div class="summary-item" v-for="item in cartItems" :key="item.id">
              <div class="item-info">
                <img :src="item.image" :alt="item.name" class="item-image">
                <div class="item-details">
                <h3>{{ item.name }}</h3>
                <p>${{ (parseFloat(item.price) * exchangeRates[delivery.country].rate).toFixed(2) }} {{ currency }}</p>
              </div>
              </div>
              <div class="item-quantity">x{{ item.quantity }}</div>
            </div>
          </div>
          <div class="summary-totals">
            <div class="total-row">
              <span>Subtotal</span>
              <span>${{ subtotal.toFixed(2) }} {{ currency }}</span>
            </div>
            <div class="total-row">
              <span>Shipping</span>
              <span>Enter shipping address</span>
            </div>
            <div class="total-row total">
              <span>Total</span>
              <span>${{ subtotal.toFixed(2) }} {{ currency }}</span>
            </div>
          </div>
          <button class="checkout-btn" @click="goToPayment">Complete Order</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getProductImage } from '../utils/productImages';

export default {
  name: 'Checkout',
  data() {
    return {
      contact: {
        email: ''
      },
      delivery: {
        country: 'Singapore',
        firstName: '',
        lastName: '',
        address: '',
        apartment: '',
        postalCode: ''
      },
      saveInfo: false,
      payment: {
        method: 'credit-card'
      },
      cartItems: [],
      currency: 'SGD',
      exchangeRates: {
        'Singapore': { currency: 'SGD', rate: 1.35 },
        'United States': { currency: 'USD', rate: 1 },
        'United Kingdom': { currency: 'GBP', rate: 0.75 },
        'Australia': { currency: 'AUD', rate: 1.50 }
      }
    }
  },
  computed: {
    subtotal() {
      return this.cartItems.reduce((total, item) => {
        const price = parseFloat(item.price)
        const rate = this.exchangeRates[this.delivery.country].rate
        return total + (price * rate * item.quantity)
      }, 0)
    }
  },
  mounted() {
    this.loadCart()
  },
  methods: {
    loadCart() {
      // 从本地存储加载购物车数据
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
    updateCurrency() {
      this.currency = this.exchangeRates[this.delivery.country].currency
    },
    goToPayment() {
      // 跳转到支付页面
      this.$router.push('/payment')
    }
  }
}
</script>

<style scoped>
.checkout {
  padding: 80px 0;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.checkout-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 40px;
}

.form-section {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.form-section h2 {
  font-size: 1.3rem;
  margin-bottom: 20px;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.shipping-method,
.payment-method {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 4px;
}

.payment-option {
  margin-bottom: 10px;
}

.order-summary {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  position: sticky;
  top: 100px;
}

.order-summary h2 {
  font-size: 1.3rem;
  margin-bottom: 20px;
  color: #333;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.item-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.item-details h3 {
  font-size: 1rem;
  margin-bottom: 5px;
  color: #333;
}

.item-details p {
  color: #666;
}

.summary-totals {
  margin-top: 30px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  color: #666;
}

.total-row.total {
  font-weight: 500;
  font-size: 1.1rem;
  color: #333;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.checkout-btn {
  width: 100%;
  padding: 15px;
  background: #333;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s;
  margin-top: 30px;
}

.checkout-btn:hover {
  background: #555;
}

@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .page-title {
    font-size: 2rem;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .checkout {
    background: var(--color-gray-200);
  }
  
  .page-title {
    color: var(--color-gray-900);
  }
  
  .checkout-form,
  .order-summary {
    background: var(--color-gray-100);
  }
  
  .form-section h2 {
    color: var(--color-gray-900);
  }
  
  .form-group label {
    color: var(--color-gray-800);
  }
  
  .form-group input,
  .form-group select {
    background: var(--color-gray-200);
    border-color: var(--color-gray-400);
    color: var(--color-gray-900);
  }
  
  .form-group input::placeholder {
    color: var(--color-gray-500);
  }
  
  .shipping-method p,
  .payment-method p {
    color: var(--color-gray-600);
  }
  
  .payment-option label {
    color: var(--color-gray-800);
  }
  
  .order-summary h2 {
    color: var(--color-gray-900);
  }
  
  .item-details h3 {
    color: var(--color-gray-900);
  }
  
  .item-details p {
    color: var(--color-gray-500);
  }
  
  .summary-item {
    border-color: var(--color-gray-700);
  }
  
  .total-row {
    color: var(--color-gray-500);
  }
  
  .total-row.total {
    color: var(--color-gray-900);
    border-color: var(--color-gray-700);
  }
  
  .checkout-btn {
    background: var(--color-gray-800);
  }
  
  .checkout-btn:hover {
    background: var(--color-gray-700);
  }
}
</style>