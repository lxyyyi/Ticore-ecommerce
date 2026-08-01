<template>
  <div class="order-detail">
    <div class="container">
      <!-- Breadcrumb -->
      <div class="breadcrumb">
        <router-link to="/account/orders" class="breadcrumb-link">My Orders</router-link>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">Order #{{ orderId }}</span>
      </div>

      <!-- Not Found -->
      <div class="not-found" v-if="!order">
        <h2>Order Not Found</h2>
        <p>The order you're looking for doesn't exist or has been removed.</p>
        <button class="back-btn" @click="$router.push('/account/orders')">Back to My Orders</button>
      </div>

      <!-- Order Detail Content -->
      <div v-else class="detail-content">
        <!-- Order Header -->
        <div class="detail-header">
          <div class="header-left">
            <h1 class="page-title">Order #{{ order.id }}</h1>
            <p class="order-date">Placed on {{ order.date }}</p>
          </div>
          <div class="order-status" :class="order.status">
            {{ order.status }}
          </div>
        </div>

        <!-- Order Items -->
        <div class="detail-section">
          <h2 class="section-heading">Items in This Order</h2>
          <div class="items-list">
            <div class="item-row" v-for="item in order.items" :key="item.id">
              <img
                :src="item.image || getProductImage('/images/products/product-' + item.id + '.jpg')"
                :alt="item.name"
                class="item-image"
                @click="goToProduct(item.id)"
                @error="item.image = getProductImage('/images/products/product-' + item.id + '.jpg')"
              >
              <div class="item-info">
                <h4 class="item-name" @click="goToProduct(item.id)">{{ item.name }}</h4>
                <p class="item-qty">Quantity: {{ item.quantity }}</p>
                <p class="item-unit-price">${{ item.price }} each</p>
              </div>
              <div class="item-subtotal">
                ${{ (parseFloat(item.price) * item.quantity).toFixed(2) }} USD
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="detail-section summary-section">
          <h2 class="section-heading">Order Summary</h2>
          <div class="summary-row">
            <span class="summary-label">Subtotal</span>
            <span class="summary-value">${{ subtotal }} USD</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">Shipping</span>
            <span class="summary-value">Free</span>
          </div>
          <div class="summary-row total-row">
            <span class="summary-label">Total</span>
            <span class="summary-value total-value">${{ order.total }} USD</span>
          </div>
        </div>

        <!-- Actions -->
        <div class="detail-actions">
          <button class="action-btn reorder-btn" @click="reorder(order)">
            Reorder
          </button>
          <button class="action-btn back-btn" @click="$router.push('/account/orders')">
            Back to My Orders
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import request from '../api/config'
import { getProductImage } from '../utils/productImages';

export default {
  name: 'OrderDetail',
  data() {
    return {
      orderId: '',
      order: null,
      localOrders: [
        {
          id: '1001',
          date: '2026-03-15',
          status: 'Delivered',
          total: '54.98',
          items: [
            {
              id: 1,
              name: 'Striped Star Thermal Flask',
              price: '26.99',
              quantity: 1,
              image: '/images/products/product-1.jpg'
            },
            {
              id: 5,
              name: 'Ballet Lace Bow Thermal Flask',
              price: '27.99',
              quantity: 1,
              image: '/images/products/product-5.jpg'
            }
          ]
        },
        {
          id: '1002',
          date: '2026-02-20',
          status: 'Shipped',
          total: '29.99',
          items: [
            {
              id: 2,
              name: 'Fruit Party Straw Cup',
              price: '29.99',
              quantity: 1,
              image: '/images/products/product-2.jpg'
            }
          ]
        }
      ]
    }
  },
  created() {
    this.localOrders = this.localOrders.map(order => ({
      ...order,
      items: order.items.map(item => ({ ...item, image: getProductImage(item.image) }))
    }))
  },
  computed: {
    subtotal() {
      if (!this.order) return '0.00'
      return this.order.items
        .reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0)
        .toFixed(2)
    }
  },
  mounted() {
    this.orderId = this.$route.params.orderId
    this.loadOrder()
  },
  methods: {
    getProductImage,
    async loadOrder() {
      // Try backend first
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await request(`/api/orders/${this.orderId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          })
          if (response.ok) {
            const data = await response.json()
            if (data && data.id) {
              this.order = {
                id: data.orderId || data.id,
                date: data.created_at ? new Date(data.created_at).toISOString().split('T')[0] : data.date,
                status: data.status,
                total: data.total,
                items: (data.items || []).map(item => ({ ...item, image: getProductImage(item.image) }))
              }
              return
            }
          }
        }
      } catch (e) {
        console.error('Failed to fetch order from backend:', e)
      }

      // Fallback to local data
      this.order = this.localOrders.find(o => o.id === this.orderId) || null
    },
    reorder(order) {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      order.items.forEach(item => {
        const existing = cart.find(ci => ci.id === item.id)
        if (existing) {
          existing.quantity += item.quantity
        } else {
          cart.push({
            id: item.id,
            name: item.name,
            price: parseFloat(item.price),
            image: item.image || getProductImage('/images/products/product-' + item.id + '.jpg'),
            quantity: item.quantity
          })
        }
      })
      localStorage.setItem('cart', JSON.stringify(cart))
      window.dispatchEvent(new CustomEvent('update-cart'))
      this.$router.push('/catalog')
    },
    goToProduct(productId) {
      this.$router.push(`/product/${productId}`)
    }
  }
}
</script>

<style scoped>
.order-detail {
  padding: 60px 0;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 30px;
  font-size: 0.9rem;
}

.breadcrumb-link {
  color: #F5A623;
  text-decoration: none;
  transition: color 0.3s ease;
}

.breadcrumb-link:hover {
  color: #E89A1C;
}

.breadcrumb-sep {
  color: #999;
}

.breadcrumb-current {
  color: #333;
  font-weight: 500;
}

/* Not Found */
.not-found {
  text-align: center;
  padding: 80px 20px;
}

.not-found h2 {
  font-size: 1.8rem;
  margin-bottom: 12px;
  color: #333;
}

.not-found p {
  color: #666;
  margin-bottom: 30px;
}

/* Detail Content */
.detail-content {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: visible;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px;
  border-bottom: 1px solid #eee;
}

.page-title {
  font-size: 1.8rem;
  color: #333;
  margin-bottom: 5px;
}

.order-date {
  color: #666;
  font-size: 0.9rem;
}

.order-status {
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.9rem;
}

.order-status.Delivered {
  background: #e6f7ee;
  color: #28a745;
}

.order-status.Shipped {
  background: #e6f7ff;
  color: #17a2b8;
}

.order-status.Pending {
  background: #fff7e6;
  color: #ffc107;
}

/* Sections */
.detail-section {
  padding: 30px;
  border-bottom: 1px solid #eee;
}

.section-heading {
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 20px;
}

/* Items */
.item-row {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid #f5f5f5;
}

.item-row:last-child {
  border-bottom: none;
}

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.item-image:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 1rem;
  color: #333;
  margin-bottom: 5px;
  cursor: pointer;
  transition: color 0.3s ease;
}

.item-name:hover {
  color: #F5A623;
}

.item-qty {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 3px;
}

.item-unit-price {
  color: #999;
  font-size: 0.85rem;
}

.item-subtotal {
  font-weight: 600;
  color: #333;
  font-size: 1rem;
  white-space: nowrap;
}

/* Summary */
.summary-section {
  background: #fafafa;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 0.95rem;
}

.summary-label {
  color: #666;
}

.summary-value {
  color: #333;
  font-weight: 500;
}

.total-row {
  border-top: 1px solid #ddd;
  margin-top: 8px;
  padding-top: 16px;
}

.total-value {
  font-size: 1.3rem;
  color: #F5A623;
  font-weight: 700;
}

/* Actions */
.detail-actions {
  display: flex;
  gap: 12px;
  padding: 30px;
  justify-content: center;
}

.action-btn {
  padding: 12px 28px;
  border-radius: 9999px;
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  z-index: 1;
  pointer-events: auto;
}

.reorder-btn {
  background: #2D2D2D;
  color: white;
  border: 1px solid #2D2D2D;
}

.reorder-btn:hover {
  background: #F5A623;
  border-color: #F5A623;
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.3);
}

.back-btn {
  background: white;
  color: #2D2D2D;
  border: 1px solid #2D2D2D;
}

.back-btn:hover {
  background: #2D2D2D;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-btn:active {
  transform: translateY(0);
}

/* Responsive */
@media (max-width: 768px) {
  .detail-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding: 20px;
  }

  .detail-section {
    padding: 20px;
  }

  .item-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .item-subtotal {
    margin-left: 0;
    align-self: flex-end;
  }

  .detail-actions {
    flex-direction: column;
    padding: 20px;
  }

  .action-btn {
    width: 100%;
    text-align: center;
  }
}
</style>
