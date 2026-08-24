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
                  <button type="button" class="nav-item" :class="{ active: activeNav === 'profile' }" @click="onNavClick('profile')">
                    <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                    <span>Profile</span>
                  </button>
                </li>
                <li>
                  <button type="button" class="nav-item" :class="{ active: activeNav === 'orders' }" @click="onNavClick('orders')">
                    <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                      <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm-2 14l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
                    </svg>
                    <span>Orders</span>
                  </button>
                </li>
                <li>
                  <button type="button" class="nav-item" :class="{ active: activeNav === 'addresses' }" @click="onNavClick('addresses')">
                    <svg viewBox="0 0 24 24" width="18" height="18" class="nav-icon">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span>Addresses</span>
                  </button>
                </li>
                <li>
                  <button type="button" class="nav-item" :class="{ active: activeNav === 'password' }" @click="onNavClick('password')">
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
        
        <!-- 主内容区域 -->
        <div class="profile-main">
          <!-- Profile个人资料 -->
          <div class="profile-section fade-in" v-if="activeNav === 'profile'">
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
          
          <!-- Order Statistics -->
          <div class="profile-section fade-in" v-if="activeNav === 'profile'">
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
          
          <!-- 订单 Orders -->
          <div class="profile-section fade-in" v-if="activeNav === 'orders'">
            <h2 class="section-title">My Orders</h2>
            <Orders :embedded="true" />
          </div>
          
          <!-- 地址簿 Address Book -->
          <div class="profile-section fade-in" v-if="activeNav === 'addresses'">
            <h2 class="section-title">Address Book</h2>
            <!-- No saved addresses message -->
            <div class="empty-addresses" v-if="addresses.length === 0">
              <svg viewBox="0 0 24 24" width="48" height="48" class="empty-icon">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <h3>No saved addresses</h3>
              <p>Add a shipping address to make checkout faster</p>
            </div>
            <!-- Address list (only when addresses exist) -->
            <div class="addresses-list" v-if="addresses.length > 0">
              <div class="address-card hover-lift" v-for="(address, idx) in addresses" :key="address.id || idx">
                <div class="address-header">
                  <h3 class="address-name">{{ address.name }}</h3>
                  <div class="address-actions">
                    <button class="secondary-btn" @click="editAddress(idx)">Edit</button>
                    <button class="danger-btn" @click="deleteAddress(idx)">Delete</button>
                  </div>
                </div>
                <p class="address-details">{{ address.street }}</p>
                <p class="address-details">{{ address.city }}{{ address.state ? ', ' + address.state : '' }} {{ address.postalCode }}</p>
                <p class="address-details">{{ address.country }}</p>
                <p class="address-details" v-if="address.phone">{{ address.phone }}</p>
              </div>
            </div>
            <!-- Add New Address button (always visible) -->
            <div class="add-address-card" v-if="!showAddAddressForm">
              <button class="add-address-btn" @click="openAddAddressForm">
                <svg viewBox="0 0 24 24" width="24" height="24" class="add-icon">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                <span>Add New Address</span>
              </button>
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
                  <button type="button" class="secondary-btn" @click="cancelAddressForm">Cancel</button>
                  <button type="submit" class="primary-btn">Save Address</button>
                </div>
              </form>
            </div>
          </div>
          
          <!-- 修改密码 Change Password -->
          <div class="profile-section fade-in" v-if="activeNav === 'password'">
            <h2 class="section-title">Change Password</h2>
            <div class="password-form">
              <div v-if="passwordError" class="alert alert-error">{{ passwordError }}</div>
              <div v-if="passwordSuccess" class="alert alert-success">{{ passwordSuccess }}</div>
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
import request from '../api/config';
import Orders from './Orders.vue';

export default {
  name: 'Profile',
  components: {
    Orders
  },
  data() {
    return {
      user: {
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
      },
      orderStats: {
        totalOrders: 0,
        pendingOrders: 0,
        totalSpent: '0.00'
      },
      addresses: [],
      activeNav: 'profile',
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
      },
      passwordError: '',
      passwordSuccess: ''
    }
  },
  mounted() {
    const token = localStorage.getItem('token');
    if (!token) {
      this.$router.push('/account/login');
      return;
    }

    // Pick tab based on route path first, then fall back to hash
    if (this.$route.path === '/account/orders') {
      this.activeNav = 'orders';
    } else {
      const hash = this.$route.hash.replace('#', '');
      if (['addresses', 'password'].includes(hash)) {
        this.activeNav = hash;
      } else {
        this.activeNav = 'profile';
      }
    }

    // Load all data
    this.loadUserProfile();
    this.loadOrderStats();
    this.loadAddresses();
  },
  watch: {
    '$route.path'(newPath) {
      // Sync tab when navigating directly to /account/orders vs /account/profile
      if (newPath === '/account/orders') {
        this.activeNav = 'orders';
      } else if (newPath === '/account/profile') {
        const hash = this.$route.hash.replace('#', '');
        if (['orders', 'addresses', 'password'].includes(hash)) {
          this.activeNav = hash;
        } else {
          this.activeNav = 'profile';
        }
      }
    },
    '$route.hash'(newHash) {
      const tab = newHash.replace('#', '');
      if (['orders', 'addresses', 'password'].includes(tab) && this.activeNav !== tab) {
        this.activeNav = tab;
      }
    }
  },
  methods: {
    onNavClick(tab) {
      this.activeNav = tab;
      if (tab === 'orders') {
        // Orders tab uses dedicated route for UI consistency
        this.$router.replace({ path: '/account/orders' }).catch(() => {});
      } else {
        // Profile / Addresses / Password tabs live on /account/profile with hash
        const hash = (tab === 'profile') ? '' : ('#' + tab);
        this.$router.replace({ path: '/account/profile', hash }).catch(() => {});
      }
    },

    async loadUserProfile() {
      const token = localStorage.getItem('token');
      if (!token) {
        this.$router.push('/account/login');
        return;
      }
      try {
        const response = await request('/api/users/profile');
        if (response.ok) {
          const data = await response.json();
          this.user = {
            firstName: data.name ? data.name.split(' ')[0] : (data.firstName || ''),
            lastName: data.name ? data.name.split(' ').slice(1).join(' ') : (data.lastName || ''),
            email: data.email || '',
            phone: data.phone || ''
          };
        } else if (response.status === 401) {
          // Token invalid or expired
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          this.$router.push('/account/login');
        }
      } catch (error) {
        console.error('Error loading user profile:', error);
      }
    },

    async loadOrderStats() {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const response = await request('/api/users/order-stats');
        if (response.ok) {
          const data = await response.json();
          this.orderStats = data;
        }
      } catch (error) {
        console.error('Error loading order stats:', error);
      }
    },

    async loadAddresses() {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const response = await request('/api/users/addresses');
        if (response.ok) {
          const data = await response.json();
          this.addresses = data || [];
        }
      } catch (error) {
        console.error('Error loading addresses:', error);
      }
    },

    async updateProfile() {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          alert('Please login first');
          return;
        }

        const payload = {
          name: `${this.user.firstName} ${this.user.lastName}`.trim(),
          phone: this.user.phone
        };

        const response = await request('/api/users/profile', {
          method: 'PUT',
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          alert('Profile updated successfully!');
        } else {
          const data = await response.json().catch(() => ({}));
          alert(data.error || 'Failed to update profile');
        }
      } catch (error) {
        console.error('Error updating profile:', error);
        alert('Network error. Please try again.');
      }
    },

    async changePassword() {
      this.passwordError = '';
      this.passwordSuccess = '';

      console.log('changePassword called, form:', { ...this.passwordForm })

      // 前端校验
      if (!this.passwordForm.currentPassword) {
        this.passwordError = '请输入当前密码';
        console.log('Validation failed: current password empty')
        return;
      }
      if (!this.passwordForm.newPassword) {
        this.passwordError = '请输入新密码';
        console.log('Validation failed: new password empty')
        return;
      }
      if (this.passwordForm.newPassword.length < 6) {
        this.passwordError = '新密码至少6位字符';
        console.log('Validation failed: new password too short')
        return;
      }
      if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
        this.passwordError = '两次输入新密码不相同';
        console.log('Validation failed: passwords do not match')
        return;
      }
      if (this.passwordForm.currentPassword === this.passwordForm.newPassword) {
        this.passwordError = '新密码不能与旧密码一致';
        console.log('Validation failed: same password')
        return;
      }

      console.log('Validation passed, sending request...')

      try {
        const response = await request('/api/users/change-password', {
          method: 'PUT',
          body: JSON.stringify({
            oldPassword: this.passwordForm.currentPassword,
            newPassword: this.passwordForm.newPassword
          })
        });

        console.log('Response status:', response.status, 'ok:', response.ok)

        if (response.ok) {
          const data = await response.json().catch(() => ({}));
          console.log('Success data:', data)
          this.passwordSuccess = data.message || 'Password changed successfully!';
          this.passwordForm = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          };
        } else {
          const data = await response.json().catch(() => ({}));
          console.log('Error data:', data)
          this.passwordError = data.error || 'Failed to change password';
        }
      } catch (error) {
        console.error('Error changing password:', error);
        this.passwordError = 'Network error. Please try again.';
      }
    },

    editAddress(index) {
      console.log('editAddress called, index:', index, 'addresses length:', this.addresses.length)
      const address = this.addresses[index]
      if (!address) {
        console.warn('Address not found at index:', index)
        return
      }
      this.editingAddressIndex = index
      this.newAddress = {
        id: address.id,
        name: address.name || '',
        street: address.street || '',
        city: address.city || '',
        state: address.state || '',
        postalCode: address.postalCode || '',
        country: address.country || '',
        phone: address.phone || ''
      }
      this.showAddAddressForm = true
      this.$nextTick(() => {
        const form = document.querySelector('.address-form')
        if (form) {
          form.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        }
      })
    },

    openAddAddressForm() {
      this.editingAddressIndex = -1;
      this.newAddress = {
        name: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        phone: ''
      };
      this.showAddAddressForm = true;
    },

    cancelAddressForm() {
      this.showAddAddressForm = false;
      this.editingAddressIndex = -1;
      this.newAddress = {
        name: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        phone: ''
      };
    },

    async deleteAddress(index) {
      if (!confirm('Are you sure you want to delete this address?')) return;

      const address = this.addresses[index];
      if (!address) return;

      try {
        if (address.id) {
          const response = await request(`/api/users/addresses/${address.id}`, {
            method: 'DELETE'
          });
          if (response.ok) {
            const data = await response.json().catch(() => null);
            this.addresses = data || this.addresses.filter((_, i) => i !== index);
          } else {
            // 降级：本地删除
            this.addresses.splice(index, 1);
          }
        } else {
          this.addresses.splice(index, 1);
        }
      } catch (error) {
        console.error('Error deleting address:', error);
        // 降级：本地删除
        this.addresses.splice(index, 1);
      }
    },

    async saveAddress() {
      // 前端校验
      if (!this.newAddress.name || !this.newAddress.street || !this.newAddress.city || !this.newAddress.country) {
        alert('Please fill in all required fields');
        return;
      }

      try {
        if (this.editingAddressIndex === -1) {
          // 添加新地址
          const response = await request('/api/users/addresses', {
            method: 'POST',
            body: JSON.stringify(this.newAddress)
          });
          if (response.ok) {
            const data = await response.json();
            this.addresses = data || [];
          } else {
            // 降级
            this.addresses.push({ ...this.newAddress, id: Date.now() });
          }
        } else {
          // 编辑现有地址
          const address = this.addresses[this.editingAddressIndex];
          const addrId = address?.id;
          if (addrId) {
            const response = await request(`/api/users/addresses/${addrId}`, {
              method: 'PUT',
              body: JSON.stringify(this.newAddress)
            });
            if (response.ok) {
              const data = await response.json();
              this.addresses = data || [];
            } else {
              // 降级
              this.addresses[this.editingAddressIndex] = { ...this.newAddress };
            }
          } else {
            // 无ID，本地更新
            this.addresses[this.editingAddressIndex] = { ...this.newAddress };
          }
        }
      } catch (error) {
        console.error('Error saving address:', error);
        // 降级：本地操作
        if (this.editingAddressIndex === -1) {
          this.addresses.push({ ...this.newAddress, id: Date.now() });
        } else {
          this.addresses[this.editingAddressIndex] = { ...this.newAddress };
        }
      }

      this.cancelAddressForm();
    },

    logout() {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.dispatchEvent(new CustomEvent('user-logout'));
      this.$router.push('/account/login');
    }
  }
}
</script>

<style scoped>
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

/* 侧边栏 */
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
}

.avatar-icon {
  fill: white;
}

.user-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 4px;
}

.user-email {
  font-size: 0.85rem;
  color: #888;
}

.account-nav {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.nav-title {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #aaa;
  margin-bottom: 10px;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #555;
  text-decoration: none;
  font-size: 0.95rem;
  border: none;
  background: none;
  width: 100%;
  text-align: left;
  font-family: inherit;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  min-height: 44px;
}

.nav-item:hover {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  color: #667eea;
  transform: translateX(5px);
}

.nav-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.nav-item.active:hover {
  transform: translateX(0);
}

.nav-icon {
  fill: currentColor;
}

.logout-btn {
  margin-top: 10px;
  color: #e74c3c;
}

.logout-btn:hover {
  background: rgba(231, 76, 60, 0.1);
  color: #e74c3c;
}

/* 主内容 */
.profile-main {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.profile-section {
  background: white;
  border-radius: 16px;
  padding: 35px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

/* 表单 */
.profile-form,
.password-form {
  max-width: 600px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  color: #555;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background: #fafafa;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  background: white;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}

.form-input.disabled {
  background: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}

.form-actions {
  display: flex;
  gap: 15px;
  margin-top: 25px;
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
  min-width: 44px;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  position: relative;
  z-index: 2;
}

.secondary-btn:hover {
  background: #e0e0e0;
}

.danger-btn {
  background: #fee;
  color: #e74c3c;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 44px;
  min-width: 44px;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  position: relative;
  z-index: 2;
}

.danger-btn:hover {
  background: #e74c3c;
  color: white;
}

/* 统计卡片 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.stat-card {
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
  border-radius: 14px;
  padding: 25px;
  text-align: center;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
}

.stat-icon svg {
  fill: white;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 0.85rem;
  color: #888;
}

/* 地址簿 */
.addresses-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.address-card {
  border: 2px solid #eee;
  border-radius: 14px;
  padding: 20px;
  transition: all 0.3s ease;
  position: relative;
  overflow: visible;
}

.address-card:hover {
  border-color: #667eea;
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.1);
}

.address-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  gap: 12px;
}

.address-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a2e;
}

.address-actions {
  display: flex;
  gap: 10px;
  flex-shrink: 0;
  z-index: 2;
  position: relative;
}

.address-details {
  font-size: 0.9rem;
  color: #666;
  margin: 3px 0;
}

.empty-addresses {
  text-align: center;
  padding: 50px 20px;
  color: #888;
  border-radius: 14px;
  background: #fafafa;
  margin-bottom: 20px;
}

.empty-addresses .empty-icon {
  fill: #ccc;
  margin-bottom: 12px;
}

.empty-addresses h3 {
  font-size: 1.15rem;
  color: #1a1a2e;
  margin: 0 0 6px 0;
  font-weight: 600;
}

.empty-addresses p {
  margin: 0;
  font-size: 0.9rem;
}

.add-address-card {
  border: 2px dashed #ccc;
  border-radius: 14px;
  padding: 20px;
  transition: all 0.3s ease;
}

.add-address-card:hover {
  border-color: #667eea;
  background: #fafaff;
}

.add-address-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  background: none;
  border: none;
  font-size: 0.95rem;
  color: #888;
  cursor: pointer;
  padding: 10px;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.add-address-btn:hover {
  color: #667eea;
}

.add-icon {
  fill: currentColor;
}

.address-form {
  margin-top: 25px;
  padding: 25px;
  background: #fafafa;
  border-radius: 14px;
  border: 1px solid #eee;
  display: block;
  position: relative;
  z-index: 10;
}

.form-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 20px;
}

/* Alert styles */
.alert {
  padding: 12px 16px;
  border-radius: 10px;
  margin-bottom: 15px;
  font-size: 0.9rem;
}

.alert-error {
  background: #fee;
  color: #c0392b;
  border: 1px solid #fcc;
}

.alert-success {
  background: #efe;
  color: #27ae60;
  border: 1px solid #cfc;
}

/* 响应式 */
@media (max-width: 768px) {
  .profile-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .profile-sidebar {
    position: static;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .address-header {
    flex-direction: column;
    gap: 10px;
  }
}

/* 动画 */
.fade-in {
  animation: fadeIn 0.5s ease-out forwards;
  opacity: 0;
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-3px);
}
</style>
