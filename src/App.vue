<template>
  <div class="app">
    <ToastContainer />
    <header class="header" :class="{ 'header-scrolled': isScrolled }">
      <div class="container">
        <div class="header-top">
          <router-link to="/" class="logo">
            <span class="logo-text">TICORE</span>
          </router-link>
          
          <nav class="nav desktop-nav">
            <ul>
              <li><router-link to="/" class="nav-link">Home</router-link></li>
              <li><router-link to="/catalog" class="nav-link">Catalog</router-link></li>
              <li><router-link to="/about" class="nav-link">About</router-link></li>
              <li><router-link to="/contact" class="nav-link">Contact</router-link></li>
            </ul>
          </nav>
          
          <div class="header-actions">
            <AppleSearch @search="handleSearch" />
            
            <div class="user-menu">
              <button class="action-btn" @click="toggleUserMenu" aria-label="User menu">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </button>
              <div class="user-dropdown" v-if="showUserMenu">
                <router-link to="/account/orders" class="dropdown-link">My Orders</router-link>
                <router-link to="/account/profile" class="dropdown-link">Profile</router-link>
                <div class="dropdown-divider"></div>
                <div v-if="currentUser" class="dropdown-link sign-out" @click="handleSignOut">Sign Out</div>
                <div v-else>
                  <router-link to="/account/login" class="dropdown-link">Sign In</router-link>
                  <router-link to="/account/register" class="dropdown-link">Sign Up</router-link>
                </div>
              </div>
            </div>
            
            <router-link to="/cart" class="action-btn cart-btn" aria-label="Shopping cart">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span class="cart-count" v-if="cartCount > 0">{{ cartCount }}</span>
            </router-link>
            
            <button class="action-btn menu-btn" @click="toggleMobileMenu" aria-label="Menu">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <template v-if="!mobileMenuOpen">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </template>
                <template v-else>
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </template>
              </svg>
            </button>
          </div>
        </div>
        
        <div v-if="mobileMenuOpen" class="mobile-nav">
          <button class="mobile-nav-close" @click="mobileMenuOpen = false" aria-label="Close menu">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <nav>
            <ul>
              <li><router-link to="/" class="nav-link" @click="mobileMenuOpen = false">Home</router-link></li>
              <li><router-link to="/catalog" class="nav-link" @click="mobileMenuOpen = false">Catalog</router-link></li>
              <li><router-link to="/about" class="nav-link" @click="mobileMenuOpen = false">About</router-link></li>
              <li><router-link to="/contact" class="nav-link" @click="mobileMenuOpen = false">Contact</router-link></li>
              <li><router-link to="/account/orders" class="nav-link" @click="mobileMenuOpen = false">My Orders</router-link></li>
              <li><router-link to="/account/profile" class="nav-link" @click="mobileMenuOpen = false">Profile</router-link></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
    
    <main class="main">
      <transition name="fade" mode="out-in">
        <router-view />
      </transition>
    </main>
    
    <button v-show="showBackToTop" class="back-to-top" @click="scrollToTop">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="18 15 12 9 6 15"/>
      </svg>
    </button>
    
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <div class="footer-brand">
              <h3 class="footer-title">TICORE</h3>
            </div>
            <p class="footer-text">RETRO BOHEMIAN. ELEGANCE VIBE.</p>
            <p class="footer-desc">Premium hydration solutions inspired by nature's beauty.</p>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">Products</h4>
            <ul class="footer-links">
              <li><router-link to="/catalog?category=bottle">Water Bottles</router-link></li>
              <li><router-link to="/catalog?category=beach">Beach Collection</router-link></li>
              <li><router-link to="/catalog?category=home">Home Series</router-link></li>
              <li><router-link to="/catalog?category=office">Office Essentials</router-link></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">Customer Service</h4>
            <ul class="footer-links">
              <li><router-link to="/contact">Contact Us</router-link></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns & Refunds</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">Company</h4>
            <ul class="footer-links">
              <li><router-link to="/about">About Us</router-link></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Partnerships</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">Follow Us</h4>
            <div class="social-links">
              <a href="https://instagram.com/ticore.sg" target="_blank" class="social-link" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Pinterest">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4"/>
                  <line x1="12" y1="8" x2="12" y2="16"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">Newsletter</h4>
            <p class="footer-text-sm">Get updates on new products and special offers.</p>
            <form class="newsletter-form" @submit.prevent="handleNewsletter">
              <input type="email" v-model="newsletterEmail" placeholder="Enter your email" class="newsletter-input">
              <button type="submit" class="newsletter-btn">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div class="footer-bottom">
          <div class="footer-bottom-left">
            <p class="footer-copyright">© 2026 TICORE. All rights reserved.</p>
          </div>
          <div class="footer-bottom-right">
            <div class="footer-links-inline">
              <a href="#" class="footer-link-sm">Privacy Policy</a>
              <a href="#" class="footer-link-sm">Terms of Service</a>
              <a href="#" class="footer-link-sm">Cookie Settings</a>
            </div>
            <div class="payment-icons">
              <span class="payment-icon">VISA</span>
              <span class="payment-icon">MC</span>
              <span class="payment-icon">AMEX</span>
              <span class="payment-icon">PP</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import AppleSearch from './components/AppleSearch.vue'
import ToastContainer from './components/ToastContainer.vue'

export default {
  name: 'App',
  components: {
    AppleSearch,
    ToastContainer
  },
  data() {
    return {
      cartCount: 0,
      showUserMenu: false,
      isScrolled: false,
      mobileMenuOpen: false,
      showBackToTop: false,
      newsletterEmail: '',
      currentUser: null
    }
  },
  mounted() {
    this.updateCartCount()
    this.loadCurrentUser()
    window.addEventListener('update-cart', this.updateCartCount)
    window.addEventListener('scroll', this.handleScroll)
    document.addEventListener('click', this.handleOutsideClick)
    // 监听用户登录事件，同步到客服系统
    window.addEventListener('user-login', this.handleUserLogin)
    window.addEventListener('user-logout', this.handleUserLogout)
  },
  beforeUnmount() {
    window.removeEventListener('update-cart', this.updateCartCount)
    window.removeEventListener('scroll', this.handleScroll)
    document.removeEventListener('click', this.handleOutsideClick)
    window.removeEventListener('user-login', this.handleUserLogin)
    window.removeEventListener('user-logout', this.handleUserLogout)
  },
  methods: {
    loadCurrentUser() {
      // 从localStorage加载登录用户信息
      const userInfo = localStorage.getItem('user')
      if (userInfo) {
        try {
          this.currentUser = JSON.parse(userInfo)
          this.syncUserToChatbot(this.currentUser)
        } catch (error) {
          this.currentUser = null
        }
      }
    },
    handleUserLogin(event) {
      // 用户登录后，同步信息到客服系统
      if (event.detail) {
        this.currentUser = event.detail
        this.syncUserToChatbot(event.detail)
      }
    },
    handleUserLogout() {
      // 用户登出后，重置客服系统用户信息
      this.currentUser = null
      if (window.updateDifyUser) {
        window.updateDifyUser({
          name: 'Guest',
          email: '',
          avatar_url: ''
        })
      }
      // 更新conversation_id为游客模式
      const chatId = localStorage.getItem('dify_chat_id') || 'guest_' + Math.random().toString(36).slice(2)
      localStorage.setItem('dify_chat_id', chatId)
      if (window.difyChatbotConfig) {
        window.difyChatbotConfig.systemVariables.conversation_id = chatId
      }
    },
    handleSignOut() {
      // 清除用户信息
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      this.currentUser = null
      // 触发用户登出事件，通知客服系统
      window.dispatchEvent(new CustomEvent('user-logout'))
      // 关闭下拉菜单
      this.showUserMenu = false
      // 跳转到首页
      this.$router.push('/')
    },
    syncUserToChatbot(user) {
      // 同步用户信息到Dify客服系统
      if (window.updateDifyUser) {
        window.updateDifyUser({
          name: user.name || user.email || 'Guest',
          email: user.email || '',
          avatar_url: ''
        })
      }
      // 更新全局变量，供index.html中的配置使用
      window.TICORE_USER = {
        id: user.id,
        name: user.name || user.email || 'Guest',
        email: user.email || ''
      }
    },
    updateCartCount() {
      const cart = localStorage.getItem('cart')
      if (cart) {
        try {
          const cartItems = JSON.parse(cart)
          this.cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
        } catch (error) {
          this.cartCount = 0
        }
      } else {
        this.cartCount = 0
      }
    },
    handleSearch(query) {
      console.log('Search query:', query)
    },
    toggleUserMenu() {
      this.showUserMenu = !this.showUserMenu
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
      document.body.style.overflow = this.mobileMenuOpen ? 'hidden' : ''
    },
    handleScroll() {
      this.isScrolled = window.scrollY > 20
      this.showBackToTop = window.scrollY > 500
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    handleOutsideClick(event) {
      const userMenu = document.querySelector('.user-menu')
      if (userMenu && !userMenu.contains(event.target)) {
        this.showUserMenu = false
      }
    },
    handleNewsletter() {
      if (this.newsletterEmail) {
        alert('Thank you for subscribing!')
        this.newsletterEmail = ''
      }
    }
  }
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-surface-alt);
}

.header {
  background: transparent;
  position: sticky;
  top: 0;
  z-index: var(--z-dropdown);
  transition: all var(--transition-base);
}

.header-scrolled {
  background: var(--color-surface);
  box-shadow: var(--shadow-nav);
}

.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  transition: all var(--transition-base);
}

.header-scrolled .header-top {
  padding: 12px 0;
}

.logo {
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: all var(--transition-base);
}

.logo:hover {
  transform: scale(1.02);
}

.logo-text {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: var(--weight-extrabold);
  color: var(--color-text-primary);
  letter-spacing: 0.08em;
  transition: all var(--transition-base);
}

.header-scrolled .logo-text {
  font-size: 1.25rem;
}

.nav ul {
  display: flex;
  list-style: none;
  gap: 4px;
  margin: 0;
  padding: 0;
}

.nav-link {
  text-decoration: none;
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-weight: var(--weight-medium);
  font-size: var(--font-size-sm);
  letter-spacing: 0.01em;
  transition: all var(--transition-base);
  position: relative;
  padding: 8px 18px;
  border-radius: var(--radius-full);
}

.nav-link:hover {
  background: var(--color-primary-50);
  color: var(--color-primary);
}

.nav-link:active {
  transform: scale(0.97);
  transition: all 0.1s ease;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.action-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 10px;
  border-radius: var(--radius-full);
  color: var(--color-text-primary);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
}

.action-btn:hover {
  background: var(--color-primary-50);
  color: var(--color-primary);
  transform: translateY(-1px);
}

.action-btn:active {
  transform: scale(0.95);
  transition: all 0.1s ease;
}

.user-menu {
  position: relative;
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--color-surface);
  box-shadow: var(--shadow-lg);
  border-radius: var(--radius-lg);
  padding: 8px 0;
  min-width: 180px;
  z-index: var(--z-modal);
  border: 1px solid var(--color-border-light);
  animation: dropdownIn var(--transition-base) ease-out;
}

@keyframes dropdownIn {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.dropdown-link {
  display: block;
  padding: 10px 20px;
  text-decoration: none;
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  transition: all var(--transition-fast);
}

.dropdown-link:hover {
  background: var(--color-primary-50);
  color: var(--color-primary);
}

.dropdown-divider {
  height: 1px;
  background: var(--color-border-light);
  margin: 8px 0;
}

.cart-btn {
  position: relative;
}

.cart-count {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-full);
  min-width: 20px;
  height: 20px;
  font-size: 10px;
  font-weight: var(--weight-semibold);
  font-family: var(--font-body);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
  box-shadow: 0 2px 8px rgba(245, 166, 35, 0.4);
  animation: cartPulse 2s ease-in-out infinite;
}

@keyframes cartPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.12); }
}

.menu-btn {
  display: none;
}

.mobile-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--color-surface);
  z-index: var(--z-modal);
  overflow-y: auto;
  padding: 80px 0 20px;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mobile-nav nav ul {
  flex-direction: column;
  gap: 4px;
  padding: 0 24px;
}

.mobile-nav .nav-link {
  display: block;
  padding: 14px 20px;
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  border-radius: var(--radius-full);
}

.mobile-nav-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 44px;
  height: 44px;
  background: var(--color-primary-50);
  border: none;
  border-radius: var(--radius-full);
  color: var(--color-text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
  z-index: 1000;
}

.mobile-nav-close:hover {
  background: var(--color-primary);
  color: white;
  transform: rotate(90deg);
}

.mobile-nav-close:active {
  transform: scale(0.9);
}

.back-to-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 48px;
  height: 48px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-dropdown);
  box-shadow: var(--shadow-lg);
  transition: all var(--transition-base);
  opacity: 0;
  transform: translateY(20px);
}

.back-to-top:hover {
  background: var(--color-primary-hover);
  transform: translateY(-2px);
}

.back-to-top:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(245, 166, 35, 0.3);
}

.back-to-top.show {
  opacity: 1;
  transform: translateY(0);
}

.main {
  flex: 1;
  padding: 40px 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-base) ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.footer {
  background: var(--color-surface-alt);
  padding: 60px 0 30px;
  border-top: 1px solid var(--color-border-light);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  margin-bottom: 40px;
}

.footer-brand {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.footer-title {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: var(--weight-extrabold);
  color: var(--color-text-primary);
  letter-spacing: 0.08em;
  margin: 0;
}

.footer-text {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.footer-desc {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

.footer-text-sm {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  margin-bottom: 12px;
}

.footer-subtitle {
  font-family: var(--font-heading);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 16px;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links a {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  transition: all var(--transition-fast);
}

.footer-links a:hover {
  color: var(--color-primary);
}

.social-links {
  display: flex;
  gap: 12px;
}

.social-link {
  width: 36px;
  height: 36px;
  background: var(--color-border-light);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.social-link:hover {
  background: var(--color-primary-50);
  color: var(--color-primary);
  transform: translateY(-2px);
}

.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.newsletter-input {
  padding: 12px 16px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
  background: var(--color-surface);
  transition: all var(--transition-fast);
}

.newsletter-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(245, 166, 35, 0.15);
}

.newsletter-btn {
  padding: 12px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.newsletter-btn:hover {
  background: var(--color-primary-hover);
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 24px;
  border-top: 1px solid var(--color-border-light);
  flex-wrap: wrap;
  gap: 16px;
}

.footer-bottom-left {
  flex: 1;
}

.footer-bottom-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.footer-copyright {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  margin: 0;
}

.footer-links-inline {
  display: flex;
  gap: 16px;
}

.footer-link-sm {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-link-sm:hover {
  color: var(--color-primary);
}

.payment-icons {
  display: flex;
  gap: 8px;
}

.payment-icon {
  font-family: var(--font-body);
  font-size: 10px;
  font-weight: var(--weight-semibold);
  color: var(--color-text-tertiary);
  background: var(--color-border-light);
  padding: 4px 8px;
  border-radius: var(--radius-sm);
}

@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }
  
  .menu-btn {
    display: flex;
  }
  
  .header-top {
    padding: 12px 0;
  }
  
  .action-btn {
    padding: 8px;
    min-width: 40px;
    min-height: 40px;
  }
  
  .mobile-nav {
    top: 0;
    padding: 80px 0 20px;
  }
  
  .mobile-nav nav ul {
    flex-direction: column;
    gap: 4px;
    padding: 0 24px;
  }
  
  .mobile-nav .nav-link {
    display: block;
    padding: 14px 20px;
    font-size: var(--font-size-base);
  }
  
  .main {
    padding: 30px 0;
  }
  
  .footer {
    padding: 40px 0 20px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
  
  .footer-bottom-right {
    flex-direction: column;
    gap: 12px;
  }
  
  .footer-links-inline {
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .newsletter-btn {
    width: 100%;
  }
  
  .back-to-top {
    width: 40px;
    height: 40px;
    bottom: 20px;
    right: 20px;
  }
}

@media (max-width: 480px) {
  .header-top {
    padding: 10px 0;
  }
  
  .logo-text {
    font-size: 1.25rem;
  }
  
  .header-scrolled .logo-text {
    font-size: 1.1rem;
  }
  
  .action-btn {
    padding: 6px;
    min-width: 36px;
    min-height: 36px;
  }
  
  .action-btn svg {
    width: 18px;
    height: 18px;
  }
  
  .main {
    padding: 20px 0;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  
  .cart-count {
    min-width: 18px;
    height: 18px;
    font-size: 9px;
    top: -2px;
    right: -2px;
  }
}

@media (max-width: 320px) {
  .header-top {
    padding: 8px 0;
  }
  
  .logo-text {
    font-size: 1.1rem;
  }
  
  .action-btn {
    padding: 4px;
    min-width: 32px;
    min-height: 32px;
  }
  
  .action-btn svg {
    width: 16px;
    height: 16px;
  }
  
  .mobile-nav {
    padding: 70px 0 20px;
  }
  
  .mobile-nav .nav-link {
    padding: 12px 18px;
    font-size: var(--font-size-sm);
  }
  
  .mobile-nav-close {
    width: 40px;
    height: 40px;
    top: 12px;
    right: 12px;
  }
  
  .main {
    padding: 16px 0;
  }
  
  .footer {
    padding: 30px 0 16px;
  }
  
  .footer-content {
    gap: 20px;
  }
  
  .footer-section {
    padding: 0 8px;
  }
  
  .back-to-top {
    width: 36px;
    height: 36px;
    bottom: 16px;
    right: 16px;
  }
  
  .cart-count {
    min-width: 16px;
    height: 16px;
    font-size: 8px;
    top: -2px;
    right: -2px;
  }
  
  .newsletter-form {
    gap: 6px;
  }
  
  .newsletter-input {
    padding: 10px 12px;
    font-size: var(--font-size-xs);
  }
  
  .newsletter-btn {
    padding: 10px;
    font-size: var(--font-size-xs);
  }
  
  .footer-bottom {
    padding-top: 16px;
  }
  
  .footer-bottom-right {
    gap: 8px;
  }
  
  .footer-links-inline {
    gap: 10px;
  }
  
  .payment-icons {
    gap: 6px;
  }
}
</style>