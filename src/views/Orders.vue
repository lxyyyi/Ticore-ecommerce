<template>
  <div class="orders" :class="{ 'orders-embedded': embedded }">
    <div class="container">
      <h1 class="page-title" v-if="!embedded">My Orders</h1>
      <div class="orders-content">
        <div class="orders-list">
          <div class="order-item" v-for="order in orders" :key="order.id">
            <div class="order-header">
              <div class="order-info">
                <h3 class="order-id">Order #{{ order.id }}</h3>
                <p class="order-date">{{ order.date }}</p>
              </div>
              <div class="order-status" :class="order.status">
                {{ order.status }}
              </div>
            </div>
            <div class="order-items">
              <div class="order-item-product" v-for="item in order.items" :key="item.id">
                <img v-if="item.image" :src="item.image" :alt="item.name" class="product-image" @error="item.image = ''">
                <div class="product-info">
                  <h4 class="product-name" @click="goToProduct(item.id)">{{ item.name }}</h4>
                  <p class="product-quantity">Quantity: {{ item.quantity }}</p>
                </div>
                <div class="product-price">${{ item.price }} USD</div>
              </div>
            </div>
            <div class="order-footer">
              <div class="order-total">
                Total: <span class="total-amount">${{ order.total }} USD</span>
              </div>
              <div class="order-actions">
                <button class="action-btn view-btn" @click="viewDetails(order.id)">View Details</button>
                <button class="action-btn reorder-btn" @click="reorder(order)">Reorder</button>
              </div>
            </div>
          </div>
        </div>
        <div class="orders-empty" v-if="orders.length === 0">
          <h3>No orders yet</h3>
          <p>You haven't placed any orders.</p>
          <router-link to="/catalog" class="shop-btn">Shop Now</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import request from '../api/config'
import { getProductImage } from '../utils/productImages';
export default {
  name: 'Orders',
  props: {
    embedded: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      orders: []
    }
  },
  mounted() {
    this.loadOrders()
  },
  methods: {
    async loadOrders() {
      try {
        const token = localStorage.getItem('token')
        console.log('Token:', token)
        if (token) {
          try {
            const response = await request('/api/orders', {
              headers: {
                'Authorization': `Bearer ${token}`
              }
            })
            console.log('Response status:', response.status)
            if (!response.ok) {
              throw new Error('Response not ok')
            }
            const data = await response.json()
            console.log('Orders data from backend:', data)
            
            // 转换后端返回的订单数据结构
            if (Array.isArray(data)) {
              this.orders = data.map(order => ({
                id: order.orderId || order.id,
                date: order.created_at ? new Date(order.created_at).toISOString().split('T')[0] : order.date,
                status: order.status,
                total: order.total,
                items: (order.items || []).map(item => ({ ...item, image: getProductImage(item.image) }))
              }))
            } else {
              this.orders = []
            }
            
            console.log('Processed orders:', this.orders)
            
            if (this.orders.length === 0) {
              // 如果后端没有订单数据，使用本地备份
              this.loadLocalOrders()
            }
          } catch (error) {
            console.error('Error fetching orders from backend:', error)
            // 使用本地数据作为备份
            this.loadLocalOrders()
          }
        } else {
          // 没有token，使用本地数据作为备份
          console.log('No token, using local orders')
          this.loadLocalOrders()
        }
      } catch (error) {
        console.error('Error loading orders:', error)
        // 使用本地数据作为备份
        this.loadLocalOrders()
      }
    },
    loadLocalOrders() {
      console.log('Loading local orders')
      const fallback = [
        {
          id: '1001',
          date: '2026-03-15',
          status: 'Delivered',
          total: '78.98',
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
          total: '32.99',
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
      this.orders = fallback.map(order => ({
        ...order,
        items: order.items.map(item => ({ ...item, image: getProductImage(item.image) }))
      }))
      console.log('Local orders loaded:', this.orders)
    },
    viewDetails(orderId) {
      this.$router.push(`/account/orders/${orderId}`)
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
.orders {
  padding: 60px 0;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.orders-content {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  overflow: visible;
}

.order-item {
  border-bottom: 1px solid #eee;
  padding: 30px;
}

.order-item:last-child {
  border-bottom: none;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.order-info h3 {
  font-size: 1.3rem;
  margin-bottom: 5px;
  color: #333;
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

.order-items {
  margin-bottom: 20px;
}

.order-item-product {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px 0;
  border-bottom: 1px solid #f5f5f5;
}

.order-item-product:last-child {
  border-bottom: none;
}

.product-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.product-info h4 {
  font-size: 1rem;
  margin-bottom: 5px;
  color: #333;
  cursor: pointer;
  transition: color 0.3s ease;
}

.product-info h4:hover {
  color: #F5A623;
}

.product-quantity {
  color: #666;
  font-size: 0.9rem;
}

.product-price {
  margin-left: auto;
  font-weight: 500;
  color: #333;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

.order-total {
  font-weight: 500;
  color: #333;
}

.total-amount {
  font-size: 1.2rem;
  margin-left: 10px;
}

.order-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 10px 20px;
  border: 1px solid #333;
  background: white;
  color: #333;
  border-radius: 9999px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  z-index: 1;
  pointer-events: auto;
}

.action-btn:hover {
  background: #333;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-btn:active {
  transform: translateY(0);
}

.view-btn {
  background: #2D2D2D;
  color: white;
  border-color: #2D2D2D;
}

.view-btn:hover {
  background: #F5A623;
  border-color: #F5A623;
  color: white;
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.3);
}

.reorder-btn {
  background: white;
  color: #2D2D2D;
  border-color: #2D2D2D;
}

.reorder-btn:hover {
  background: #2D2D2D;
  color: white;
}

.orders-empty {
  text-align: center;
  padding: 80px 0;
}

.orders-empty h3 {
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #333;
}

.orders-empty p {
  color: #666;
  margin-bottom: 30px;
}

.shop-btn {
  display: inline-block;
  padding: 12px 30px;
  background: #333;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 500;
  transition: background 0.3s;
}

.shop-btn:hover {
  background: #555;
}

@media (max-width: 768px) {
  .order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .order-footer {
    flex-direction: column;
    align-items: stretch;
    gap: 15px;
  }
  
  .order-actions {
    justify-content: center;
  }
  
  .order-item-product {
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  
  .product-price {
    margin-left: 0;
    margin-top: 10px;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .orders {
    background: var(--color-gray-200);
  }
  
  .page-title {
    color: var(--color-gray-900);
  }
  
  .order-item {
    background: var(--color-gray-100);
  }
  
  .order-id {
    color: var(--color-gray-900);
  }
  
  .order-date {
    color: var(--color-gray-500);
  }
  
  .order-item-product {
    border-color: var(--color-gray-700);
  }
  
  .product-info h4 {
    color: var(--color-gray-900);
  }
  
  .product-quantity,
  .product-price {
    color: var(--color-gray-500);
  }
  
  .order-total {
    color: var(--color-gray-900);
  }
  
  .action-btn {
    background: var(--color-gray-200);
    border-color: var(--color-gray-500);
    color: var(--color-gray-900);
  }
  
  .action-btn:hover {
    background: var(--color-gray-300);
  }
  
  .view-btn {
    background: var(--color-gray-800);
    color: var(--color-gray-100);
  }
  
  .view-btn:hover {
    background: var(--color-gray-700);
  }
  
  .orders-empty h3 {
    color: var(--color-gray-900);
  }
  
  .orders-empty p {
    color: var(--color-gray-500);
  }
  
  .shop-btn {
    background: var(--color-gray-800);
  }
  
  .shop-btn:hover {
    background: var(--color-gray-700);
  }
}

/* Embedded mode (for Profile page) */
.orders-embedded {
  padding: 0;
}

.orders-embedded .container {
  max-width: 100%;
  padding: 0;
}

.orders-embedded .orders-content {
  background: transparent;
  box-shadow: none;
  border-radius: 12px;
  padding: 0;
}

.orders-embedded .order-item {
  padding: 20px 0;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 8px;
}

.orders-embedded .order-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.orders-embedded .order-header {
  margin-bottom: 12px;
}

.orders-embedded .order-info h3 {
  font-size: 1.1rem;
  color: #1a1a2e;
  font-weight: 600;
}

.orders-embedded .order-date {
  color: #888;
  font-size: 0.85rem;
}

.orders-embedded .order-status {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.orders-embedded .order-status.Delivered {
  background: #e8f5e9;
  color: #2e7d32;
}

.orders-embedded .order-status.Shipped {
  background: #e3f2fd;
  color: #1565c0;
}

.orders-embedded .order-status.Pending {
  background: #fff3e0;
  color: #ef6c00;
}

.orders-embedded .order-status.Cancelled {
  background: #ffebee;
  color: #c62828;
}

.orders-embedded .product-image {
  width: 64px;
  height: 64px;
  border-radius: 10px;
}

.orders-embedded .order-item-product {
  padding: 10px 0;
  gap: 14px;
}

.orders-embedded .product-info h4 {
  font-size: 0.95rem;
  color: #1a1a2e;
  font-weight: 500;
}

.orders-embedded .product-info h4:hover {
  color: #667eea;
}

.orders-embedded .product-quantity {
  color: #888;
  font-size: 0.85rem;
}

.orders-embedded .product-price {
  color: #1a1a2e;
  font-weight: 600;
}

.orders-embedded .order-total {
  color: #1a1a2e;
  font-weight: 500;
}

.orders-embedded .total-amount {
  font-size: 1.1rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.orders-embedded .order-footer {
  margin-top: 15px;
  padding-top: 10px;
  border-top: 1px solid #f5f5f5;
}

.orders-embedded .action-btn {
  padding: 10px 25px;
  font-size: 0.9rem;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 44px;
  font-weight: 500;
}

.orders-embedded .view-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
  font-weight: 600;
}

.orders-embedded .view-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
}

.orders-embedded .reorder-btn {
  background: #f0f0f0;
  color: #555;
}

.orders-embedded .reorder-btn:hover {
  background: #e0e0e0;
}

.orders-embedded .orders-empty {
  padding: 50px 0;
}

.orders-embedded .orders-empty h3 {
  color: #1a1a2e;
  font-weight: 600;
}

.orders-embedded .orders-empty p {
  color: #888;
}

.orders-embedded .shop-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
  padding: 12px 35px;
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
  font-weight: 600;
}

.orders-embedded .shop-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
}

.orders-embedded .orders-empty {
  text-align: center;
  padding: 40px 0 20px;
}
</style>