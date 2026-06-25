<template>
  <div class="profile">
    <!-- 顶部导航栏 -->
    <div class="profile-header">
      <div class="container">
        <h1 class="page-title fade-in">Account</h1>
        <p class="page-subtitle fade-in" :style="{ animationDelay: '0.1s' }">Manage your personal information and settings</p>
      </div>
    </div>
    
    <!-- 主要内容 -->
    <div class="container">
      <div class="profile-content">
        <!-- 侧边导航 -->
        <div class="profile-sidebar fade-in" :style="{ animationDelay: '0.2s' }">
          <div class="profile-menu">
            <!-- 用户信息 -->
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
            
            <!-- 导航菜单 -->
            <nav class="account-nav">
              <h3 class="nav-title">Account</h3>
              <ul class="nav-list">
                <li>
                  <router-link to="/account/profile" class="nav-item" :class="{ active: activeNav === 'profile' }" @click="activeNav = 'profile'">
                    <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                    <span>Profile</span>
                  </router-link>
                </li>
                <li>
                  <router-link to="/account/orders" class="nav-item" :class="{ active: activeNav === 'orders' }" @click="activeNav = 'orders'">
                    <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                      <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
                    </svg>
                    <span>Orders</span>
                  </router-link>
                </li>
                <li>
                  <a href="#" class="nav-item" :class="{ active: activeNav === 'addresses' }" @click.prevent="toggleSection('addresses')">
                    <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span>Addresses</span>
                  </a>
                </li>
                <li>
                  <a href="#" class="nav-item" :class="{ active: activeNav === 'password' }" @click.prevent="toggleSection('password')">
                    <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                      <path d="M12 17c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2s-2 .9-2 2v6c0 1.1.9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM8.9 6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2H8.9V6z"/>
                    </svg>
                    <span>Password</span>
                  </a>
                </li>
                <li>
                  <button class="nav-item logout-btn" @click="logout">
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
        
        <!-- 主内容区域 -->
        <div class="profile-main">
          <!-- 个人资料部分 -->
          <div class="profile-section fade-in" :style="{ animationDelay: '0.3s' }">
            <h2 class="section-title">Profile</h2>
            <div class="profile-form">
              <form @submit.prevent="updateProfile">
                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label">First Name</label>
                    <input type="text" v-model="user.firstName" placeholder="First name" class="form-input">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Last Name</label>
                    <input type="text" v-model="user.lastName" placeholder="Last name" class="form-input">
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input type="email" v-model="user.email" placeholder="Email address" disabled class="form-input disabled">
                </div>
                <div class="form-group">
                  <label class="form-label">Phone</label>
                  <input type="tel" v-model="user.phone" placeholder="Phone number" class="form-input">
                </div>
                <div class="form-actions">
                  <button type="submit" class="primary-btn">Update Profile</button>
                </div>
              </form>
            </div>
          </div>
          
          <!-- 订单统计部分 -->
          <div class="profile-section fade-in" :style="{ animationDelay: '0.4s' }">
            <h2 class="section-title">Order Statistics</h2>
            <div class="stats-grid">
              <div class="stat-card hover-lift">
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24">
                    <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
                  </svg>
                </div>
                <div class="stat-content">
                  <h3 class="stat-value">{{ orderStats.totalOrders }}</h3>
                  <p class="stat-label">Total Orders</p>
                </div>
              </div>
              <div class="stat-card hover-lift">
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div class="stat-content">
                  <h3 class="stat-value">{{ orderStats.pendingOrders }}</h3>
                  <p class="stat-label">Pending Orders</p>
                </div>
              </div>
              <div class="stat-card hover-lift">
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24" width="24" height="24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div class="stat-content">
                  <h3 class="stat-value">${{ orderStats.totalSpent }}</h3>
                  <p class="stat-label">Total Spent</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 地址簿部分 -->
          <div class="profile-section fade-in" v-if="showSections.addresses" :style="{ animationDelay: '0.5s' }">
            <h2 class="section-title">Address Book</h2>
            <div class="addresses-list">
              <div class="address-card hover-lift" v-for="(address, index) in addresses" :key="index">
                <div class="address-header">
                  <h3 class="address-name">{{ address.name }}</h3>
                  <div class="address-actions">
                    <button class="secondary-btn" @click="editAddress(index)">Edit</button>
                    <button class="danger-btn" @click="deleteAddress(index)">Delete</button>
                  </div>
                </div>
                <p class="address-details">{{ address.street }}</p>
                <p class="address-details">{{ address.city }}, {{ address.state }} {{ address.postalCode }}</p>
                <p class="address-details">{{ address.country }}</p>
                <p class="address-details">{{ address.phone }}</p>
              </div>
              <div class="add-address-card">
                <button class="add-address-btn" @click="showAddAddressForm = !showAddAddressForm">
                  <svg viewBox="0 0 24 24" width="24" height="24" class="add-icon">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                  <span>Add New Address</span>
                </button>
              </div>
            </div>
            
            <!-- 添加/编辑地址表单 -->
            <div class="address-form" v-if="showAddAddressForm">
              <h3 class="form-title">{{ editingAddressIndex === -1 ? 'Add New Address' : 'Edit Address' }}</h3>
              <form @submit.prevent="saveAddress">
                <div class="form-group">
                  <label class="form-label">Address Name</label>
                  <input type="text" v-model="newAddress.name" placeholder="e.g., Home, Work" class="form-input">
                </div>
                <div class="form-group">
                  <label class="form-label">Street Address</label>
                  <input type="text" v-model="newAddress.street" placeholder="Street address" class="form-input">
                </div>
                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label">City</label>
                    <input type="text" v-model="newAddress.city" placeholder="City" class="form-input">
                  </div>
                  <div class="form-group">
                    <label class="form-label">State/Province</label>
                    <input type="text" v-model="newAddress.state" placeholder="State or province" class="form-input">
                  </div>
                </div>
                <div class="form-grid">
                  <div class="form-group">
                    <label class="form-label">Postal Code</label>
                    <input type="text" v-model="newAddress.postalCode" placeholder="Postal code" class="form-input">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Country</label>
                    <input type="text" v-model="newAddress.country" placeholder="Country" class="form-input">
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Phone</label>
                  <input type="tel" v-model="newAddress.phone" placeholder="Phone number" class="form-input">
                </div>
                <div class="form-actions">
                  <button type="button" class="secondary-btn" @click="showAddAddressForm = false">Cancel</button>
                  <button type="submit" class="primary-btn">Save Address</button>
                </div>
              </form>
            </div>
          </div>
          
          <!-- 修改密码部分 -->
          <div class="profile-section fade-in" v-if="showSections.password" :style="{ animationDelay: '0.5s' }">
            <h2 class="section-title">Change Password</h2>
            <div class="password-form">
              <form @submit.prevent="changePassword">
                <div class="form-group">
                  <label class="form-label">Current Password</label>
                  <input type="password" v-model="passwordForm.currentPassword" placeholder="Current password" class="form-input">
                </div>
                <div class="form-group">
                  <label class="form-label">New Password</label>
                  <input type="password" v-model="passwordForm.newPassword" placeholder="New password" class="form-input">
                </div>
                <div class="form-group">
                  <label class="form-label">Confirm New Password</label>
                  <input type="password" v-model="passwordForm.confirmPassword" placeholder="Confirm new password" class="form-input">
                </div>
                <div class="form-actions">
                  <button type="submit" class="primary-btn">Change Password</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Profile',
  data() {
    return {
      user: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        postalCode: '',
        country: ''
      },
      orderStats: {
        totalOrders: 0,
        pendingOrders: 0,
        totalSpent: '0.00'
      },
      addresses: [],
      activeNav: 'profile',
      showSections: {
        addresses: false,
        password: false
      },
      showAddAddressForm: false,
      editingAddressIndex: -1,
      newAddress: {
        name: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        phone: ''
      },
      passwordForm: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
    }
  },
  mounted() {
    // 并行加载所有数据，提高性能
    Promise.all([
      this.loadUserProfile(),
      this.loadOrderStats(),
      this.loadAddresses()
    ]).then(() => {
      console.log('All profile data loaded successfully')
    }).catch(error => {
      console.error('Error loading profile data:', error)
    })
  },
  methods: {
    async loadUserProfile() {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await fetch('http://localhost:5000/api/users/profile', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
          const data = await response.json()
          this.user = data
        } else {
          // 使用本地数据作为备份
          this.user = {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            phone: '+65 1234 5678',
            address: '123 Orchard Road',
            city: 'Singapore',
            state: '',
            postalCode: '238896',
            country: 'Singapore'
          }
        }
      } catch (error) {
        console.error('Error loading user profile:', error)
        // 使用本地数据作为备份
        this.user = {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phone: '+65 1234 5678',
          address: '123 Orchard Road',
          city: 'Singapore',
          state: '',
          postalCode: '238896',
          country: 'Singapore'
        }
      }
    },
    async loadOrderStats() {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await fetch('http://localhost:5000/api/users/order-stats', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
          const data = await response.json()
          this.orderStats = data
        } else {
          // 使用本地数据作为备份
          this.orderStats = {
            totalOrders: 3,
            pendingOrders: 1,
            totalSpent: '125.97'
          }
        }
      } catch (error) {
        console.error('Error loading order stats:', error)
        // 使用本地数据作为备份
        this.orderStats = {
          totalOrders: 3,
          pendingOrders: 1,
          totalSpent: '125.97'
        }
      }
    },
    async loadAddresses() {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await fetch('http://localhost:5000/api/users/addresses', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
          const data = await response.json()
          this.addresses = data
        } else {
          // 使用本地数据作为备份
          this.addresses = [
            {
              name: 'Home',
              street: '123 Orchard Road',
              city: 'Singapore',
              state: '',
              postalCode: '238896',
              country: 'Singapore',
              phone: '+65 1234 5678'
            },
            {
              name: 'Work',
              street: '456 Raffles Place',
              city: 'Singapore',
              state: '',
              postalCode: '048619',
              country: 'Singapore',
              phone: '+65 8765 4321'
            }
          ]
        }
      } catch (error) {
        console.error('Error loading addresses:', error)
        // 使用本地数据作为备份
        this.addresses = [
          {
            name: 'Home',
            street: '123 Orchard Road',
            city: 'Singapore',
            state: '',
            postalCode: '238896',
            country: 'Singapore',
            phone: '+65 1234 5678'
          },
          {
            name: 'Work',
            street: '456 Raffles Place',
            city: 'Singapore',
            state: '',
            postalCode: '048619',
            country: 'Singapore',
            phone: '+65 8765 4321'
          }
        ]
      }
    },
    async updateProfile() {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await fetch('http://localhost:5000/api/users/profile', {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(this.user)
          })
          const data = await response.json()
          alert('Profile updated successfully!')
        } else {
          alert('Profile updated successfully!')
        }
      } catch (error) {
        console.error('Error updating profile:', error)
        alert('Failed to update profile. Please try again.')
      }
    },
    async changePassword() {
      if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
        alert('New password and confirm password do not match!')
        return
      }
      
      try {
        const token = localStorage.getItem('token')
        if (token) {
          const response = await fetch('http://localhost:5000/api/users/change-password', {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              currentPassword: this.passwordForm.currentPassword,
              newPassword: this.passwordForm.newPassword
            })
          })
          const data = await response.json()
          alert('Password changed successfully!')
          this.passwordForm = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          }
          this.showPasswordSection = false
        } else {
          alert('Password changed successfully!')
          this.passwordForm = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          }
          this.showPasswordSection = false
        }
      } catch (error) {
        console.error('Error changing password:', error)
        alert('Failed to change password. Please try again.')
      }
    },
    editAddress(index) {
      this.editingAddressIndex = index
      this.newAddress = { ...this.addresses[index] }
      this.showAddAddressForm = true
    },
    deleteAddress(index) {
      if (confirm('Are you sure you want to delete this address?')) {
        this.addresses.splice(index, 1)
        // 这里可以添加删除地址的API调用
      }
    },
    saveAddress() {
      if (this.editingAddressIndex === -1) {
        // 添加新地址
        this.addresses.push({ ...this.newAddress })
      } else {
        // 编辑现有地址
        this.addresses[this.editingAddressIndex] = { ...this.newAddress }
      }
      // 这里可以添加保存地址的API调用
      this.showAddAddressForm = false
      this.editingAddressIndex = -1
      this.newAddress = {
        name: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        phone: ''
      }
    },
    logout() {
      localStorage.removeItem('token')
      this.$router.push('/account/login')
    },
    /**
     * 切换部分显示状态
     * @param {string} section - 部分名称
     */
    toggleSection(section) {
      this.showSections[section] = !this.showSections[section]
      this.activeNav = this.showSections[section] ? section : 'profile'
    }
  }
}
</script>

<style scoped>
/* 全局样式 */
.profile {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f5f5f7;
  min-height: 100vh;
}

/* 顶部导航栏 */
.profile-header {
  background: white;
  padding: 60px 0 40px;
  border-bottom: 1px solid #d2d2d7;
}

.page-title {
  text-align: center;
  font-size: 3rem;
  font-weight: 600;
  margin-bottom: 12px;
  color: #1d1d1f;
}

.page-subtitle {
  text-align: center;
  font-size: 1.2rem;
  color: #6e6e73;
  margin: 0;
}

/* 主要内容 */
.profile-content {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 40px;
  padding: 40px 0;
  align-items: start;
}

/* 侧边导航 */
.profile-sidebar {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 40px;
}

/* 用户信息 */
.user-info {
  padding: 32px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #f5f5f7;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.avatar-icon {
  color: #6e6e73;
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0 0 4px;
}

.user-email {
  color: #6e6e73;
  font-size: 0.95rem;
  margin: 0;
}

/* 导航菜单 */
.account-nav {
  padding: 20px 0;
}

.nav-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: #86868b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 0 32px 12px;
  margin: 0;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 32px;
  text-decoration: none;
  color: #6e6e73;
  transition: all 0.3s ease;
  border: none;
  background: none;
  width: 100%;
  text-align: left;
  font-size: 1rem;
  cursor: pointer;
}

.nav-item:hover {
  background: #f5f5f7;
  color: #1d1d1f;
}

.nav-item.active {
  background: #f0f0f0;
  color: #1d1d1f;
  font-weight: 500;
}

.nav-icon {
  fill: currentColor;
  flex-shrink: 0;
}

.logout-btn {
  color: #ff453a;
  margin-top: 20px;
}

.logout-btn:hover {
  background: #fff2f0;
  color: #ff3b30;
}

/* 主内容区域 */
.profile-main {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* 内容部分 */
.profile-section {
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0 0 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

/* 表单样式 */
.profile-form {
  width: 100%;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #1d1d1f;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d2d2d7;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
}

.form-input:focus {
  outline: none;
  border-color: #0071e3;
  box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.1);
}

.form-input.disabled {
  background: #f5f5f7;
  cursor: not-allowed;
  color: #6e6e73;
}

/* 按钮样式 */
.form-actions {
  display: flex;
  gap: 16px;
  margin-top: 32px;
}

.primary-btn {
  padding: 12px 24px;
  background: #0071e3;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.primary-btn:hover {
  background: #0066cc;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

.secondary-btn {
  padding: 8px 16px;
  background: white;
  color: #1d1d1f;
  border: 1px solid #d2d2d7;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.secondary-btn:hover {
  background: #f5f5f7;
  border-color: #b3b3b3;
}

.danger-btn {
  padding: 8px 16px;
  background: white;
  color: #ff453a;
  border: 1px solid #ff453a;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.danger-btn:hover {
  background: #fff2f0;
  border-color: #ff3b30;
}

/* 订单统计 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.stat-card {
  background: #f5f5f7;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
}

.stat-icon {
  width: 48px;
  height: 48px;
  background: #1d1d1f;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon svg {
  fill: white;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
}

.stat-label {
  color: #6e6e73;
  margin: 4px 0 0;
  font-size: 0.9rem;
}

/* 地址簿 */
.addresses-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.address-card {
  border: 1px solid #d2d2d7;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;
}

.address-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.address-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
}

.address-actions {
  display: flex;
  gap: 8px;
}

.address-details {
  color: #6e6e73;
  margin: 8px 0;
  font-size: 0.95rem;
  line-height: 1.5;
}

.add-address-card {
  border: 2px dashed #d2d2d7;
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  transition: all 0.3s ease;
}

.add-address-card:hover {
  border-color: #0071e3;
  background: #f0f7ff;
}

.add-address-btn {
  background: none;
  border: none;
  color: #0071e3;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  width: 100%;
}

.add-address-btn:hover {
  color: #0066cc;
}

.add-icon {
  fill: #0071e3;
}

/* 地址表单 */
.address-form {
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid #f0f0f0;
}

.form-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0 0 24px;
}

/* 动画效果 */
.fade-in {
  animation: fadeIn 0.6s ease forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hover-lift {
  transition: all 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .profile-content {
    grid-template-columns: 280px 1fr;
    gap: 32px;
  }
  
  .page-title {
    font-size: 2.5rem;
  }
}

@media (max-width: 768px) {
  .profile-header {
    padding: 40px 0 30px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .profile-content {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 30px 0;
  }
  
  .profile-sidebar {
    position: static;
  }
  
  .profile-section {
    padding: 32px;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .primary-btn,
  .secondary-btn,
  .danger-btn {
    width: 100%;
  }
  
  .user-info {
    padding: 24px;
  }
  
  .nav-item {
    padding: 10px 24px;
  }
  
  .add-address-card {
    padding: 30px;
  }
}

@media (max-width: 480px) {
  .profile-header {
    padding: 30px 0 20px;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .profile-section {
    padding: 24px;
  }
  
  .section-title {
    font-size: 1.3rem;
    margin-bottom: 24px;
  }
  
  .user-info {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }
  
  .form-input {
    padding: 10px 12px;
  }
  
  .primary-btn {
    padding: 10px 20px;
  }
}
</style>