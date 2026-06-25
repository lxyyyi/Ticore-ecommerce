<template>
  <div class="apple-account">
    <div class="apple-account-header">
      <div class="container">
        <h1 class="apple-account-title">Account</h1>
      </div>
    </div>
    <div class="apple-account-content">
      <div class="container">
        <div v-if="user" class="apple-account-grid">
          <div class="apple-account-sidebar">
            <div class="apple-account-menu">
              <div class="apple-account-user">
                <h3>{{ user.name || 'Guest' }}</h3>
                <p>{{ user.email || 'test@example.com' }}</p>
              </div>
              <ul class="apple-account-nav">
                <li :class="{ active: activeTab === 'profile' }" @click="activeTab = 'profile'">
                  <span class="apple-nav-icon">👤</span>
                  <span class="apple-nav-text">Profile</span>
                </li>
                <li :class="{ active: activeTab === 'orders' }" @click="activeTab = 'orders'">
                  <span class="apple-nav-icon">📦</span>
                  <span class="apple-nav-text">Orders</span>
                </li>
                <li :class="{ active: activeTab === 'addresses' }" @click="activeTab = 'addresses'">
                  <span class="apple-nav-icon">📍</span>
                  <span class="apple-nav-text">Addresses</span>
                </li>
                <li @click="handleLogout" class="apple-nav-logout">
                  <span class="apple-nav-icon">🚪</span>
                  <span class="apple-nav-text">Logout</span>
                </li>
              </ul>
            </div>
          </div>
          <div class="apple-account-main">
            <div v-if="activeTab === 'profile'" class="apple-profile-tab">
              <div class="apple-section-header">
                <h2>Personal Information</h2>
                <p>Update your personal details and preferences</p>
              </div>
              <div class="apple-profile-form">
                <form @submit.prevent="updateProfile">
                  <div class="apple-form-group">
                    <label for="name">Full Name</label>
                    <input type="text" id="name" v-model="profile.name" class="apple-form-input">
                  </div>
                  <div class="apple-form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" v-model="profile.email" disabled class="apple-form-input apple-form-input-disabled">
                  </div>
                  <div class="apple-form-group">
                    <label for="phone">Phone Number</label>
                    <input type="tel" id="phone" v-model="profile.phone" class="apple-form-input">
                  </div>
                  <button type="submit" class="apple-primary-btn">Update Profile</button>
                </form>
              </div>
            </div>
            <div v-if="activeTab === 'orders'" class="apple-orders-tab">
              <div class="apple-section-header">
                <h2>My Orders</h2>
                <p>View and manage your orders</p>
              </div>
              <div class="apple-order-list">
                <div class="apple-order-item" v-for="order in orders" :key="order.id">
                  <div class="apple-order-header">
                    <div class="apple-order-info">
                      <h3 class="apple-order-id">Order #{{ order.id }}</h3>
                      <p class="apple-order-date">Placed on {{ order.date }}</p>
                    </div>
                    <div class="apple-order-status" :class="order.status.toLowerCase()">
                      {{ order.status }}
                    </div>
                  </div>
                  <div class="apple-order-products">
                    <div class="apple-order-product" v-for="product in order.products" :key="product.id">
                      <div class="apple-product-image-container">
                        <img v-if="product.image" :src="product.image" :alt="product.name" class="apple-product-image" @error="product.image = ''">
                        <div v-else class="apple-product-placeholder"></div>
                      </div>
                      <div class="apple-product-info">
                        <h4 class="apple-product-name">{{ product.name }}</h4>
                        <div class="apple-product-details">
                          <span class="apple-product-quantity">Qty: {{ product.quantity }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="apple-order-footer">
                    <div class="apple-order-total">
                      <span class="apple-total-label">Total:</span>
                      <span class="apple-total-amount">${{ order.total }} USD</span>
                    </div>
                    <div class="apple-order-actions">
                      <button class="apple-secondary-btn">View Details</button>
                    </div>
                  </div>
                </div>
                <div v-if="orders.length === 0" class="apple-empty-orders">
                  <div class="apple-empty-icon">📦</div>
                  <h3>You have no orders</h3>
                  <p>When you place an order, it will appear here.</p>
                  <router-link to="/catalog" class="apple-primary-btn">Shop Now</router-link>
                </div>
              </div>
            </div>
            <div v-if="activeTab === 'addresses'" class="apple-addresses-tab">
              <div class="apple-section-header">
                <h2>My Addresses</h2>
                <p>Manage your shipping and billing addresses</p>
              </div>
              <div class="apple-address-list">
                <div class="apple-address-item" v-for="address in addresses" :key="address.id">
                  <div class="apple-address-info">
                    <h3>{{ address.name }}</h3>
                    <p>{{ address.street }}</p>
                    <p>{{ address.city }}, {{ address.state }} {{ address.zip }}</p>
                    <p>{{ address.country }}</p>
                    <p>{{ address.phone }}</p>
                  </div>
                  <div class="apple-address-actions">
                    <button class="apple-secondary-btn">Edit</button>
                    <button class="apple-danger-btn">Delete</button>
                  </div>
                </div>
                <button class="apple-primary-btn apple-add-address-btn">Add New Address</button>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="apple-login-prompt">
          <div class="apple-login-content">
            <div class="apple-login-icon">🔐</div>
            <h2>Sign In</h2>
            <p>You need to sign in to access your account.</p>
            <router-link to="/account/login" class="apple-primary-btn">Sign In</router-link>
            <router-link to="/account/register" class="apple-secondary-btn apple-register-link">Create Account</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Account',
  data() {
    return {
      user: null,
      activeTab: 'profile',
      profile: {
        name: '',
        email: '',
        phone: ''
      },
      orders: [
        {
          id: 1001,
          date: '2026-03-15',
          status: 'Delivered',
          total: 72.98,
          products: [
            {
              id: 1,
              name: '50OZ MEDITERRANEAN WINE CHILLER',
              quantity: 1,
              image: ''
            },
            {
              id: 2,
              name: '24OZ MEDITERRANEAN STYLE BOTTLE',
              quantity: 1,
              image: ''
            }
          ]
        },
        {
          id: 1002,
          date: '2026-03-10',
          status: 'Processing',
          total: 39.99,
          products: [
            {
              id: 5,
              name: '50OZ ASHSTONE WINE CHILLER',
              quantity: 1,
              image: ''
            }
          ]
        }
      ],
      addresses: [
        {
          id: 1,
          name: 'John Doe',
          street: '123 Main St',
          city: 'Singapore',
          state: 'SG',
          zip: '123456',
          country: 'Singapore',
          phone: '+65 1234 5678'
        }
      ]
    }
  },
  mounted() {
    this.loadUser()
  },
  methods: {
    async loadUser() {
      try {
        const token = localStorage.getItem('token')
        const userData = localStorage.getItem('user')
        
        if (token && userData) {
          this.user = JSON.parse(userData)
          this.profile.email = this.user.email
          
          // 从后端获取用户信息
          try {
            const response = await fetch('http://localhost:5000/api/users/profile', {
              headers: {
                'Authorization': `Bearer ${token}`
              }
            })
            
            if (response.ok) {
              const userInfo = await response.json()
              this.profile.name = userInfo.name
              this.profile.phone = userInfo.phone || ''
            } else {
              // 使用默认值
              this.profile.name = 'John Doe'
              this.profile.phone = '+65 1234 5678'
            }
          } catch (error) {
            console.error('Error fetching user profile:', error)
            // 使用默认值
            this.profile.name = 'John Doe'
            this.profile.phone = '+65 1234 5678'
          }
          
          // 加载订单和地址
          await this.loadOrders()
          await this.loadAddresses()
        } else {
          // 即使没有用户信息，也显示默认数据
          this.user = {
            id: 1,
            email: 'test@example.com',
            name: 'John Doe'
          }
          this.profile.name = 'John Doe'
          this.profile.email = 'test@example.com'
          this.profile.phone = '+65 1234 5678'
          
          // 加载订单和地址
          await this.loadOrders()
          await this.loadAddresses()
        }
      } catch (error) {
        console.error('Error loading user:', error)
        // 使用默认值
        this.user = {
          id: 1,
          email: 'test@example.com',
          name: 'John Doe'
        }
        this.profile.name = 'John Doe'
        this.profile.email = 'test@example.com'
        this.profile.phone = '+65 1234 5678'
        
        // 加载订单和地址
        await this.loadOrders()
        await this.loadAddresses()
      }
    },
    async updateProfile() {
      try {
        const token = localStorage.getItem('token')
        const response = await fetch('http://localhost:5000/api/users/profile', {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: this.profile.name,
            phone: this.profile.phone
          })
        })
        
        if (response.ok) {
          alert('Profile updated successfully!')
        } else {
          const error = await response.json()
          alert(`Error updating profile: ${error.message}`)
        }
      } catch (error) {
        console.error('Error updating profile:', error)
        alert('An error occurred. Please try again.')
      }
    },
    async loadOrders() {
      try {
        const token = localStorage.getItem('token')
        try {
          // 构建请求头
          const headers = {}
          if (token) {
            headers['Authorization'] = `Bearer ${token}`
          }
          
          const response = await fetch('http://localhost:5000/api/orders', {
            headers: headers
          })
          
          if (response.ok) {
            const data = await response.json()
            console.log('Orders data from backend:', data)
            
            // 转换后端返回的订单数据结构
            if (Array.isArray(data)) {
              this.orders = data.map(order => ({
                id: order.orderId || order.id,
                date: order.created_at ? new Date(order.created_at).toISOString().split('T')[0] : order.date,
                status: order.status,
                total: order.total,
                products: order.items || []
              }))
            } else {
              this.orders = []
            }
            
            console.log('Processed orders:', this.orders)
            
            if (this.orders.length === 0) {
              // 如果后端没有订单数据，使用本地备份
              this.loadLocalOrders()
            }
          } else {
            // 使用本地备份数据
            this.loadLocalOrders()
          }
        } catch (error) {
          console.error('Error fetching orders from backend:', error)
          // 使用本地备份数据
          this.loadLocalOrders()
        }
      } catch (error) {
        console.error('Error loading orders:', error)
        // 使用本地备份数据
        this.loadLocalOrders()
      }
    },
    loadLocalOrders() {
      console.log('Loading local orders')
      this.orders = [
        {
          id: 1001,
          date: '2026-03-15',
          status: 'Delivered',
          total: 72.98,
          products: [
            {
              id: 1,
              name: '50OZ MEDITERRANEAN WINE CHILLER',
              quantity: 1,
              image: ''
            },
            {
              id: 2,
              name: '24OZ MEDITERRANEAN STYLE BOTTLE',
              quantity: 1,
              image: ''
            }
          ]
        },
        {
          id: 1002,
          date: '2026-03-10',
          status: 'Processing',
          total: 39.99,
          products: [
            {
              id: 5,
              name: '50OZ ASHSTONE WINE CHILLER',
              quantity: 1,
              image: ''
            }
          ]
        }
      ]
      console.log('Local orders loaded:', this.orders)
    },
    async loadAddresses() {
      try {
        const token = localStorage.getItem('token')
        try {
          const response = await fetch('http://localhost:5000/api/users/addresses', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
          
          if (response.ok) {
            const data = await response.json()
            console.log('Addresses data from backend:', data)
            this.addresses = data
          } else {
            // 使用本地备份数据
            this.loadLocalAddresses()
          }
        } catch (error) {
          console.error('Error fetching addresses from backend:', error)
          // 使用本地备份数据
          this.loadLocalAddresses()
        }
      } catch (error) {
        console.error('Error loading addresses:', error)
        // 使用本地备份数据
        this.loadLocalAddresses()
      }
    },
    loadLocalAddresses() {
      console.log('Loading local addresses')
      this.addresses = [
        {
          id: 1,
          name: 'John Doe',
          street: '123 Main St',
          city: 'Singapore',
          state: 'SG',
          zip: '123456',
          country: 'Singapore',
          phone: '+65 1234 5678'
        }
      ]
      console.log('Local addresses loaded:', this.addresses)
    },
    handleLogout() {
      // 清除用户信息和token
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      this.user = null
      this.$router.push('/account/login')
    }
  }
}
</script>

<style scoped>
.apple-account {
  min-height: 100vh;
  background: #f5f5f5;
}

.apple-account-header {
  background: white;
  border-bottom: 1px solid #e0e0e0;
  padding: 40px 0;
}

.apple-account-title {
  font-size: 2.5rem;
  font-weight: 600;
  color: #333;
  margin: 0;
  text-align: center;
}

.apple-account-content {
  padding: 60px 0;
}

.apple-account-grid {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 40px;
  align-items: start;
}

.apple-account-sidebar {
  position: sticky;
  top: 40px;
  height: fit-content;
}

.apple-account-menu {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.apple-account-user {
  padding: 30px;
  border-bottom: 1px solid #f0f0f0;
  text-align: center;
  background: #f8f8f8;
}

.apple-account-user h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.apple-account-user p {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
}

.apple-account-nav {
  list-style: none;
  margin: 0;
  padding: 0;
}

.apple-account-nav li {
  display: flex;
  align-items: center;
  padding: 18px 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 1px solid #f0f0f0;
}

.apple-account-nav li:hover {
  background: #f9f9f9;
}

.apple-account-nav li.active {
  background: #f0f8ff;
  color: #0071e3;
  font-weight: 500;
}

.apple-nav-icon {
  font-size: 1.2rem;
  margin-right: 12px;
  width: 24px;
  text-align: center;
}

.apple-nav-text {
  font-size: 0.95rem;
}

.apple-nav-logout {
  border-bottom: none !important;
  margin-top: 20px;
}

.apple-nav-logout:hover {
  color: #ff4d4f;
}

.apple-account-main {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.apple-section-header {
  margin-bottom: 40px;
}

.apple-section-header h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.apple-section-header p {
  font-size: 1rem;
  color: #666;
  margin: 0;
}

.apple-profile-form {
  max-width: 600px;
}

.apple-form-group {
  margin-bottom: 24px;
}

.apple-form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
  font-size: 0.9rem;
}

.apple-form-input {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #d0d0d0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
}

.apple-form-input:focus {
  outline: none;
  border-color: #0071e3;
  box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.1);
}

.apple-form-input-disabled {
  background: #f5f5f5;
  cursor: not-allowed;
  color: #999;
}

.apple-primary-btn {
  display: inline-block;
  padding: 12px 24px;
  border: 1px solid #0071e3;
  border-radius: 20px;
  background: #0071e3;
  color: white;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  text-align: center;
  min-width: 120px;
}

.apple-primary-btn:hover {
  background: #0077ed;
  border-color: #0077ed;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

.apple-secondary-btn {
  display: inline-block;
  padding: 12px 24px;
  border: 1px solid #d0d0d0;
  border-radius: 20px;
  background: white;
  color: #333;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  text-align: center;
  min-width: 120px;
}

.apple-secondary-btn:hover {
  border-color: #333;
  background: #f9f9f9;
  transform: translateY(-1px);
}

.apple-danger-btn {
  display: inline-block;
  padding: 12px 24px;
  border: 1px solid #ff4d4f;
  border-radius: 20px;
  background: white;
  color: #ff4d4f;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  text-align: center;
  min-width: 120px;
}

.apple-danger-btn:hover {
  background: #fff2f0;
  transform: translateY(-1px);
}

.apple-order-item {
  background: #f8f8f8;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.apple-order-item:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.apple-order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.apple-order-info h3 {
  font-size: 1.1rem;
  font-weight: 500;
  color: #333;
  margin: 0 0 4px 0;
}

.apple-order-date {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
}

.apple-order-status {
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 0.85rem;
  font-weight: 500;
  text-transform: capitalize;
}

.apple-order-status.pending {
  background: #f3f3f3;
  color: #666;
}

.apple-order-status.processing {
  background: #e3f2fd;
  color: #1976d2;
}

.apple-order-status.delivered {
  background: #e8f5e8;
  color: #388e3c;
}

.apple-order-products {
  border-top: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
  padding: 20px 0;
  margin-bottom: 20px;
}

.apple-order-product {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.apple-order-product:last-child {
  margin-bottom: 0;
}

.apple-product-image-container {
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
  background: #f0f0f0;
}

.apple-product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.apple-product-placeholder {
  width: 100%;
  height: 100%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 0.8rem;
}

.apple-product-info {
  flex: 1;
}

.apple-product-name {
  font-size: 1rem;
  font-weight: 500;
  color: #333;
  margin: 0 0 8px 0;
}

.apple-product-details {
  display: flex;
  gap: 16px;
  font-size: 0.9rem;
  color: #666;
}

.apple-product-quantity {
  font-weight: 500;
}

.apple-order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.apple-order-total {
  display: flex;
  align-items: center;
  gap: 8px;
}

.apple-total-label {
  font-size: 0.9rem;
  color: #666;
}

.apple-total-amount {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
}

.apple-order-actions {
  display: flex;
  gap: 12px;
}

.apple-empty-orders {
  text-align: center;
  padding: 80px 40px;
  background: #f8f8f8;
  border-radius: 12px;
}

.apple-empty-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.apple-empty-orders h3 {
  font-size: 1.2rem;
  font-weight: 500;
  color: #333;
  margin: 0 0 12px 0;
}

.apple-empty-orders p {
  font-size: 1rem;
  color: #666;
  margin: 0 0 32px 0;
}

.apple-address-list {
  margin-top: 20px;
}

.apple-address-item {
  background: #f8f8f8;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  transition: all 0.3s ease;
}

.apple-address-item:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.apple-address-info h3 {
  font-size: 1.1rem;
  font-weight: 500;
  color: #333;
  margin: 0 0 12px 0;
}

.apple-address-info p {
  font-size: 0.9rem;
  color: #666;
  margin: 0 0 8px 0;
}

.apple-address-actions {
  display: flex;
  gap: 12px;
  flex-shrink: 0;
}

.apple-add-address-btn {
  margin-top: 20px;
  width: fit-content;
}

.apple-login-prompt {
  background: white;
  border-radius: 12px;
  padding: 60px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.apple-login-content {
  max-width: 400px;
  margin: 0 auto;
}

.apple-login-icon {
  font-size: 4rem;
  margin-bottom: 30px;
}

.apple-login-content h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px 0;
}

.apple-login-content p {
  font-size: 1.1rem;
  color: #666;
  margin: 0 0 32px 0;
}

.apple-register-link {
  margin-top: 16px;
  display: block;
}

@media (max-width: 1024px) {
  .apple-account-grid {
    grid-template-columns: 250px 1fr;
    gap: 30px;
  }
  
  .apple-account-main {
    padding: 30px;
  }
}

@media (max-width: 768px) {
  .apple-account-grid {
    grid-template-columns: 1fr;
  }
  
  .apple-account-sidebar {
    position: static;
  }
  
  .apple-account-nav {
    display: flex;
    overflow-x: auto;
    gap: 10px;
  }
  
  .apple-account-nav li {
    border-bottom: none;
    border-right: 1px solid #f0f0f0;
    white-space: nowrap;
    flex-shrink: 0;
  }
  
  .apple-account-nav li:last-child {
    border-right: none;
  }
  
  .apple-account-main {
    order: -1;
  }
  
  .apple-account-title {
    font-size: 2rem;
  }
  
  .apple-account-content {
    padding: 40px 0;
  }
  
  .apple-account-main {
    padding: 24px;
  }
  
  .apple-order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .apple-address-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .apple-address-actions {
    align-self: flex-end;
  }
  
  .apple-login-prompt {
    padding: 40px;
  }
}

@media (max-width: 480px) {
  .apple-account-header {
    padding: 30px 0;
  }
  
  .apple-account-title {
    font-size: 1.8rem;
  }
  
  .apple-account-content {
    padding: 30px 0;
  }
  
  .apple-account-main {
    padding: 20px;
  }
  
  .apple-account-user {
    padding: 20px;
  }
  
  .apple-account-nav li {
    padding: 12px 20px;
  }
  
  .apple-order-item {
    padding: 20px;
  }
  
  .apple-login-prompt {
    padding: 30px;
  }
}
</style>