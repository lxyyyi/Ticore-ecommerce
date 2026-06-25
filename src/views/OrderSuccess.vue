<template>
  <div class="order-success">
    <div class="container">
      <div class="success-message">
        <div class="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#8a4af3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your purchase. Your order has been successfully placed.</p>
        <div class="order-info">
          <p>Order ID: {{ orderId }}</p>
          <p>Estimated Delivery: {{ estimatedDelivery }}</p>
        </div>
        <div class="action-buttons">
          <button class="btn primary-btn" @click="goToAccount">View My Orders</button>
          <button class="btn secondary-btn" @click="goToHome">Continue Shopping</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderSuccess',
  data() {
    return {
      orderId: '',
      estimatedDelivery: ''
    }
  },
  mounted() {
    // 从URL参数中获取订单ID
    const orderIdParam = this.$route.query.orderId
    if (orderIdParam) {
      this.orderId = orderIdParam
    } else {
      // 生成模拟订单ID作为备用
      this.orderId = 'TIC' + Math.floor(Math.random() * 1000000)
    }
    // 计算预计送达日期（7天后）
    const deliveryDate = new Date()
    deliveryDate.setDate(deliveryDate.getDate() + 7)
    this.estimatedDelivery = deliveryDate.toLocaleDateString()
  },
  methods: {
    goToAccount() {
      this.$router.push('/account')
    },
    goToHome() {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.order-success {
  padding: 80px 0;
  background-color: #f9f9f9;
  min-height: 80vh;
  display: flex;
  align-items: center;
}

.success-message {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 40px;
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
}

.success-icon {
  margin-bottom: 20px;
}

.success-icon svg {
  margin: 0 auto;
}

.success-message h1 {
  font-size: 24px;
  margin-bottom: 10px;
  color: #333;
}

.success-message p {
  margin-bottom: 20px;
  color: #666;
}

.order-info {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 4px;
  margin: 20px 0;
  text-align: left;
}

.order-info p {
  margin: 10px 0;
  font-weight: 600;
}

.action-buttons {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 30px;
}

.btn {
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  font-size: 14px;
}

.primary-btn {
  background-color: #8a4af3;
  color: white;
}

.primary-btn:hover {
  background-color: #7a3af0;
}

.secondary-btn {
  background-color: #f0f0f0;
  color: #333;
  border: 1px solid #ddd;
}

.secondary-btn:hover {
  background-color: #e0e0e0;
}

@media (max-width: 768px) {
  .action-buttons {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}
</style>