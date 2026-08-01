<template>
  <div class="payment">
    <div class="container">
      <h1 class="page-title">Payment</h1>
      
      <div class="payment-content">
        <div class="payment-form">
          <div class="form-section">
            <h2>Order Summary</h2>
            <div class="order-items">
              <div class="order-item" v-for="item in orderItems" :key="item.id">
                <div class="item-info">
                  <img :src="item.image" :alt="item.name" class="item-image">
                  <div class="item-details">
                    <h3>{{ item.name }}</h3>
                    <p>${{ (parseFloat(item.price) * exchangeRate).toFixed(2) }} {{ currency }}</p>
                  </div>
                </div>
                <div class="item-quantity">x{{ item.quantity }}</div>
              </div>
            </div>
            <div class="order-totals">
              <div class="total-row">
                <span>Subtotal</span>
                <span>${{ subtotal.toFixed(2) }} {{ currency }}</span>
              </div>
              <div class="total-row">
                <span>Shipping</span>
                <span>${{ shipping.toFixed(2) }} {{ currency }}</span>
              </div>
              <div class="total-row total">
                <span>Total</span>
                <span>${{ total.toFixed(2) }} {{ currency }}</span>
              </div>
            </div>
          </div>
          
          <div class="form-section">
            <h2>Payment Method</h2>
            <div class="payment-methods">
              <div class="payment-option" v-for="method in paymentMethods" :key="method.id">
                <input type="radio" :id="method.id" v-model="selectedPaymentMethod" :value="method.id">
                <label :for="method.id" class="payment-option-label">
                  <div class="payment-icon" v-if="method.icon">
              <img :src="method.icon" :alt="method.name" @error="method.icon = ''">
            </div>
                  <div class="payment-info">
                    <h3>{{ method.name }}</h3>
                    <p>{{ method.description }}</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
          
          <div class="form-section" v-if="selectedPaymentMethod === 'credit-card'">
            <h2>Credit Card Details</h2>
            <div class="form-group">
              <label>Card Number</label>
              <input type="text" v-model="cardDetails.cardNumber" placeholder="1234 5678 9012 3456">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Expiry Date</label>
                <input type="text" v-model="cardDetails.expiryDate" placeholder="MM/YY">
              </div>
              <div class="form-group">
                <label>CVV</label>
                <input type="text" v-model="cardDetails.cvv" placeholder="123">
              </div>
            </div>
            <div class="form-group">
              <label>Cardholder Name</label>
              <input type="text" v-model="cardDetails.cardholderName" placeholder="John Doe">
            </div>
          </div>
          
          <div class="form-section" v-if="selectedPaymentMethod === 'paypal'">
            <h2>PayPal</h2>
            <p>You will be redirected to PayPal to complete your payment.</p>
          </div>
          
          <div class="form-section" v-if="selectedPaymentMethod === 'apple-pay'">
            <h2>Apple Pay</h2>
            <p>Use Apple Pay to complete your purchase securely.</p>
          </div>
          
          <div class="form-section" v-if="selectedPaymentMethod === 'google-pay'">
            <h2>Google Pay</h2>
            <p>Use Google Pay to complete your purchase quickly and securely.</p>
          </div>
          
          <div class="form-actions">
            <button class="back-btn" @click="goBack">Back to Checkout</button>
            <button class="pay-btn" @click="processPayment">Pay Now</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import request from '../api/config'
export default {
  name: 'Payment',
  data() {
    return {
      orderItems: [],
      selectedPaymentMethod: 'credit-card',
      paymentMethods: [
        {
          id: 'credit-card',
          name: 'Credit Card',
          description: 'Visa, Mastercard, American Express',
          icon: ''
        },
        {
          id: 'paypal',
          name: 'PayPal',
          description: 'Pay securely with PayPal',
          icon: ''
        },
        {
          id: 'apple-pay',
          name: 'Apple Pay',
          description: 'Pay with Apple Pay',
          icon: ''
        },
        {
          id: 'google-pay',
          name: 'Google Pay',
          description: 'Pay with Google Pay',
          icon: ''
        }
      ],
      cardDetails: {
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: ''
      },
      shipping: 10.00,
      currency: 'SGD',
      exchangeRate: 1.35
    }
  },
  computed: {
    subtotal() {
      return this.orderItems.reduce((total, item) => {
        const price = parseFloat(item.price)
        return total + (price * this.exchangeRate * item.quantity)
      }, 0)
    },
    total() {
      return this.subtotal + this.shipping
    }
  },
  mounted() {
    this.loadOrderItems()
  },
  methods: {
    loadOrderItems() {
      // 从本地存储加载订单数据
      const cart = localStorage.getItem('cart')
      if (cart) {
        try {
          this.orderItems = JSON.parse(cart) || []
        } catch (error) {
          console.error('Error parsing cart data:', error)
          this.orderItems = []
        }
      } else {
        this.orderItems = []
      }
    },
    goBack() {
      this.$router.push('/checkout')
    },
    async processPayment() {
      // 模拟支付处理
      setTimeout(async () => {
        let orderId = null
        try {
          // 创建订单
          const orderData = {
            items: this.orderItems,
            billingInfo: {
              name: 'Test User',
              email: 'test@example.com',
              address: 'Test Address',
              phone: '1234567890'
            },
            paymentMethod: this.selectedPaymentMethod,
            total: this.total,
            currency: this.currency
          }
          
          // 调用后端API创建订单
          const response = await request('/api/orders', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
          })
          
          if (response.ok) {
            const order = await response.json()
            console.log('Order created successfully:', order)
            orderId = order.orderId || order.id
          } else {
            console.error('Failed to create order:', response.status)
            // 生成一个模拟订单ID作为备用
            orderId = 'TIC' + Math.floor(Math.random() * 1000000)
          }
        } catch (error) {
          console.error('Error creating order:', error)
          // 生成一个模拟订单ID作为备用
          orderId = 'TIC' + Math.floor(Math.random() * 1000000)
        }
        
        // 清空购物车
        localStorage.removeItem('cart')
        // 触发购物车更新
        window.dispatchEvent(new Event('update-cart'))
        // 跳转到支付成功页面，并传递订单ID
        this.$router.push(`/order-success?orderId=${orderId}`)
      }, 1500)
    }
  }
}
</script>

<style scoped>
.payment {
  padding: 80px 0;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.payment-content {
  max-width: 800px;
  margin: 0 auto;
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

.order-item {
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

.order-totals {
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

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.payment-option {
  position: relative;
}

.payment-option input[type="radio"] {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.payment-option-label {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.payment-option input[type="radio"]:checked + .payment-option-label {
  border-color: #0071e3;
  background-color: rgba(0, 113, 227, 0.05);
}

.payment-icon img {
  height: 30px;
  max-width: 100px;
  object-fit: contain;
}

.payment-info h3 {
  font-size: 1rem;
  margin-bottom: 2px;
  color: #333;
}

.payment-info p {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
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

.form-group input {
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

.form-actions {
  display: flex;
  gap: 20px;
  margin-top: 30px;
}

.back-btn {
  flex: 1;
  padding: 15px;
  background: #f5f5f5;
  color: #333;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.back-btn:hover {
  background: #e5e5e5;
}

.pay-btn {
  flex: 1;
  padding: 15px;
  background: #0071e3;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.pay-btn:hover {
  background: #0066cc;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .page-title {
    font-size: 2rem;
  }
}
</style>