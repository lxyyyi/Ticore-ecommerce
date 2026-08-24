<template>
  <div class="profile">
    <!-- Account header (same as Profile.vue) -->
    <div class="profile-header">
      <div class="container">
        <h1 class="page-title fade-in">Account</h1>
        <p class="page-subtitle fade-in" :style="{ animationDelay: '0.1s' }">Manage your personal information and settings</p>
      </div>
    </div>

    <div class="container">
      <div class="profile-content">
      <!-- Sidebar navigation (same as Profile.vue) -->
      <div class="profile-sidebar fade-in" :style="{ animationDelay: '0.2s' }">
        <div class="profile-menu">
          <div class="user-info">
            <div class="user-avatar">
              <svg viewBox="0 0 24 24" width="48" height="48" class="avatar-icon">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
            <div class="user-details">
              <h3 class="user-name">{{ user.firstName }} {{ user.lastName }}</h3>
              <p class="user-email">{{ user.email }}</p>
            </div>
          </div>
          <nav class="account-nav">
            <h3 class="nav-title">Account</h3>
            <ul class="nav-list">
              <li>
                <button type="button" class="nav-item" @click="onNavClick('profile')">
                  <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                  <span>Profile</span>
                </button>
              </li>
              <li>
                <button type="button" class="nav-item active">
                  <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                    <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
                  </svg>
                  <span>Orders</span>
                </button>
              </li>
              <li>
                <button type="button" class="nav-item" @click="onNavClick('addresses')">
                  <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span>Addresses</span>
                </button>
              </li>
              <li>
                <button type="button" class="nav-item" @click="onNavClick('password')">
                  <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                    <path d="M12 17c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2s-2 .9-2 2v6c0 1.1.9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM8.9 6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2H8.9V6z"/>
                  </svg>
                  <span>Password</span>
                </button>
              </li>
              <li>
                <button type="button" class="nav-item logout-btn" @click="logout">
                  <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5z"/>
                    <path d="M4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                  </svg>
                  <span>Sign Out</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <!-- Main content: order detail -->
      <div class="profile-main">
        <!-- Breadcrumb -->
        <div class="breadcrumb">
          <button class="breadcrumb-link" @click="$router.push('/account/orders')">← Back to My Orders</button>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Order #{{ orderId }}</span>
        </div>

        <!-- Not Found -->
        <div class="not-found profile-section fade-in" v-if="!order">
          <h2>Order Not Found</h2>
          <p>The order you're looking for doesn't exist or has been removed.</p>
          <button class="primary-btn" @click="$router.push('/account/orders')">Back to My Orders</button>
        </div>

        <!-- Order Detail -->
        <div v-else>
          <!-- Order header card -->
          <div class="profile-section fade-in">
            <div class="detail-header">
              <div class="header-left">
                <h2 class="section-title">Order #{{ order.id }}</h2>
                <p class="order-date meta-text">Placed on {{ order.date }}</p>
              </div>
              <div class="order-status" :class="order.statusClass">
                {{ order.status }}
              </div>
            </div>
          </div>

          <!-- Items in order -->
          <div class="profile-section fade-in">
            <h3 class="section-title">Items in This Order</h3>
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
                  ${{ (parseFloat(item.price) * item.quantity).toFixed(2) }}
                </div>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="profile-section fade-in summary-section">
            <h3 class="section-title">Order Summary</h3>
            <div class="summary-row">
              <span class="summary-label">Subtotal</span>
              <span class="summary-value">${{ subtotal }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">Shipping</span>
              <span class="summary-value">Free</span>
            </div>
            <div class="summary-row total-row">
              <span class="summary-label">Total</span>
              <span class="summary-value total-value">${{ order.total }}</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="profile-section fade-in">
            <div class="detail-actions">
              <button class="primary-btn" @click="reorder(order)">
                Reorder
              </button>
              <button class="secondary-btn" @click="$router.push('/account/orders')">
                Back to My Orders
              </button>
            </div>
          </div>
        </div>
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
      user: { firstName: '', lastName: '', email: '', phone: '' },
      localOrders: [
        {
          id: '1001',
          date: '2026-03-15',
          status: 'Delivered',
          total: '54.98',
          items: [
            { id: 1, name: 'Striped Star Thermal Flask', price: '26.99', quantity: 1, image: '/images/products/product-1.jpg' },
            { id: 5, name: 'Ballet Lace Bow Thermal Flask', price: '27.99', quantity: 1, image: '/images/products/product-5.jpg' }
          ]
        },
        {
          id: '1002',
          date: '2026-02-20',
          status: 'Shipped',
          total: '29.99',
          items: [
            { id: 2, name: 'Fruit Party Straw Cup', price: '29.99', quantity: 1, image: '/images/products/product-2.jpg' }
          ]
        }
      ]
    }
  },
  created() {
    this.localOrders = this.localOrders.map(order => ({
      ...order,
      items: order.items.map(item => ({ ...item, image: getProductImage(item.image) }))
    }));
  },
  computed: {
    subtotal() {
      if (!this.order) return '0.00'
      return this.order.items.reduce(
        (sum, item) => sum + parseFloat(item.price) * item.quantity,
        0
      ).toFixed(2)
    }
  },
  mounted() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.$router.push('/account/login');
      return;
    }
    this.orderId = this.$route.params.orderId;
    this.loadUserProfile();
    this.loadOrder();
  },
  methods: {
    getProductImage,
    onNavClick(tab) {
      if (tab === 'orders') {
        this.$router.push('/account/orders');
      } else {
        const hash = (tab === 'profile') ? '' : ('#' + tab);
        this.$router.push({ path: '/account/profile', hash });
      }
    },
    logout() {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new CustomEvent('user-logout'));
      this.$router.push('/account/login');
    },
    async loadUserProfile() {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const resp = await request('/api/users/profile');
        if (resp.ok) {
          const data = await resp.json();
          this.user = {
            firstName: data.name ? data.name.split(' ')[0] : '',
            lastName: data.name ? data.name.split(' ').slice(1).join(' ') : '',
            email: data.email || '',
            phone: data.phone || ''
          };
        } else if (resp.status === 401) {
          localStorage.removeItem('token');
          this.$router.push('/account/login');
        }
      } catch (e) {
          console.error('Error loading user profile:', e);
        }
    },
    async loadOrder() {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await request(`/api/orders/${this.orderId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          })
          if (response.ok) {
            const data = await response.json()
            if (data) {
              this.order = {
                id: data.orderId || data.id,
                date: data.created_at
                  ? new Date(data.created_at).toISOString().split('T')[0]
                  : data.date,
                status: data.status,
                statusClass: (data.status || '').toLowerCase(),
                total: data.total,
                items: (data.items || []).map(item => ({
                  ...item, image: getProductImage(item.image)
                }))
              }
              return
            }
          }
        }
      } catch (e) {
        console.error('Failed to fetch order from backend:', e)
      }
      // Fallback to local sample data
      this.order = this.localOrders.find(o => o.id === this.orderId)
        || this.localOrders.find(o => String(o.id) === String(this.orderId))
        || null
      if (this.order) {
        this.order.statusClass = (this.order.status || '').toLowerCase()
      }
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
/* Reuse Profile styles from Profile page (same design language)
.profile, .profile-header, .container, .profile-content, .profile-sidebar,
.profile-menu, .user-info, .user-avatar, .avatar-icon, .user-details,
.user-name, .user-email, .account-nav, .nav-title, .nav-list, .nav-item,
.nav-icon, .logout-btn, .profile-main, .profile-section, .section-title,
.meta-text, .order-status, .form-grid, .form-group, .form-label,
.form-input, .primary-btn, .secondary-btn, .danger-btn,
/* Profile page's styles from Profile
/* Order Detail styles  */
/* ---- Profile styles */
.profile {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  min-height: 100vh;
  background: linear-gradient(180deg, #fafafa 0%, #f5f5f5 100%);
}

.profile-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
  padding: 60px 0 50px;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 10px;
  letter-spacing: 2px;
}

.page-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.profile-content {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 30px;
  margin-top: -40px;
  padding-bottom: 60px;
}

.profile-sidebar {
  background: white;
  border-radius: 16px;
  padding: 30px 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 100px;
  height: fit-content;
}

.profile-menu {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.user-info {
  text-align: center;
  padding-bottom: 25px;
  border-bottom: 1px solid #eee;
}

.user-avatar {
  width: 72px;
  height: 72px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
  overflow: hidden;
}

.avatar-icon {
  fill: rgba(255, 255, 255, 0.9);
}

.user-details h3 {
  margin: 0 0 4px 0;
  font-size: 1.1rem;
  color: #1a1a2e;
}

.user-details p {
  margin: 0;
  font-size: 0.9rem;
  color: #888;
}

.account-nav h3 {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #999;
  margin: 0 0 15px;
}

.account-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.account-nav li {
  list-style: none;
}

.nav-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: transparent;
  border: none;
  border-radius: 10px;
  color: #555;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.25s ease;
  text-align: left;
}

.nav-item:hover {
  background: #f5f5f7;
  color: #1a1a2e;
}

.nav-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.nav-icon {
  flex-shrink: 0;
}

.logout-btn:hover {
  background: #ffebee;
  color: #c62828;
}

.profile-main {
  min-width: 0;
}

.profile-section {
  background: white;
  border-radius: 16px;
  padding: 35px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 25px 0;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

.meta-text {
  color: #888;
  font-size: 0.9rem;
  margin: 6px 0 0;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 0.9rem;
  color: #888;
}

.breadcrumb-link {
  background: none;
  border: none;
  padding: 0;
  color: #667eea;
  cursor: pointer;
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb-link:hover {
  color: #764ba2;
  text-decoration: underline;
}

.breadcrumb-sep { color: #ccc; }
.breadcrumb-current { color: #333; font-weight: 500; }

/* Not Found */
.not-found {
  text-align: center;
  padding: 60px 20px;
}

.not-found h2 {
  font-size: 1.6rem;
  margin: 0 0 12px;
  color: #1a1a2e;
}

.not-found p {
  color: #666;
  margin: 0 0 24px;
}

/* Order header */
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.header-left .section-title {
  margin: 0 0 4px;
}

.order-status {
  padding: 8px 18px;
  border-radius: 9999px;
  font-weight: 500;
  font-size: 0.88rem;
}

.order-status.delivered {
  background: #e8f5e9;
  color: #2e7d32;
}
.order-status.shipped {
  background: #e3f2fd;
  color: #1565c0;
}
.order-status.pending {
  background: #fff3e0;
  color: #ef6c00;
}
.order-status.cancelled {
  background: #ffebee;
  color: #c62828;
}
.order-status.processing {
  background: #f3e5f5;
  color: #6a1b9a;
}

/* Items */
.items-list {
  display: flex;
  flex-direction: column;
}

.item-row {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
}

.item-row:last-child { border-bottom: none; }

.item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  flex-shrink: 0;
}

.item-image:hover {
  transform: scale(1.03);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.10);
}

.item-info { flex: 1 1 auto; min-width: 0; }

.item-name {
  font-size: 1rem;
  font-weight: 500;
  color: #1a1a2e;
  margin: 0 0 5px 0;
  cursor: pointer;
  transition: color 0.2s ease;
}

.item-name:hover { color: #667eea; }

.item-qty { color: #888; font-size: 0.88rem; margin: 0 0 4px; }
.item-unit-price { color: #aaa; font-size: 0.82rem; margin: 0; }

.item-subtotal {
  font-weight: 600;
  color: #1a1a2e;
  font-size: 1rem;
  white-space: nowrap;
}

/* Summary */
.summary-section { background: #fafafa;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  font-size: 0.95rem;
}

.summary-label { color: #666; }
.summary-value { color: #1a1a2e; font-weight: 500; }

.total-row {
  border-top: 1px solid #e0e0e0;
  margin-top: 10px;
  padding-top: 16px;
}

.total-value {
  font-size: 1.3rem;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Actions */
.detail-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.primary-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 35px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.primary-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
}

.secondary-btn {
  background: #f0f0f0;
  color: #555;
  border: none;
  padding: 10px 25px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 44px;
  -webkit-tap-highlight-color: transparent;
}

.secondary-btn:hover {
  background: #e0e0e0;
}

/* Responsive */
@media (max-width: 900px) {
  .profile-content {
    grid-template-columns: 1fr;
    margin-top: -30px;
  }

  .profile-sidebar {
    position: static;
  }

  .page-title { font-size: 1.8rem; }
}

@media (max-width: 600px) {
  .item-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .item-subtotal { align-self: flex-end; margin-left: 0; }
  .detail-actions { flex-direction: column; }
  .detail-actions button { width: 100%; }
}

/* fade-in animation */
.fade-in {
  animation: fadeInUp 0.5s ease both;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
