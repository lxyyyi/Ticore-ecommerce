<template>
  <div class="app">
    <ToastContainer />
    <header class="header" :class="{ 'header-scrolled': isScrolled }">
      <div class="container">
        <div class="header-top">
          <router-link to="/" class="logo">
            <div class="logo-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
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
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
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
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
              <span class="cart-count" v-if="cartCount > 0">{{ cartCount }}</span>
            </router-link>
            
            <button class="action-btn menu-btn" @click="toggleMobileMenu" aria-label="Menu">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path v-if="!mobileMenuOpen" d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path v-else d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        
        <div v-if="mobileMenuOpen" class="mobile-nav">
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
      <svg viewBox="0 0 24 24" width="20" height="20">
        <path d="M7 14l5-5 5 5H7z"/>
      </svg>
    </button>
    
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <div class="footer-brand">
              <div class="logo-icon footer-logo-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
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
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Pinterest">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.64 6.8c-.15 1.58-.8 3.1-1.8 4.16-.94 1.02-2.23 1.7-3.68 1.78-.67.03-1.35-.16-1.9-.46-.52-.3-.93-.75-1.12-1.3-.19-.55-.1-1.17.21-1.68.31-.51.85-.85 1.45-.91.13 1.83 1.47 3.35 3.25 3.35.65 0 1.26-.24 1.73-.66.47-.42.73-.97.73-1.57 0-.87-.54-1.67-1.38-2.05-.18-.09-.37-.14-.57-.14-.33 0-.65.11-.92.32-.27.2-.48.47-.6.78-.13.32-.19.67-.17 1.02.05 1.13.9 2.06 1.98 2.06.53 0 1.03-.22 1.41-.58.38-.36.61-.86.61-1.41 0-1.24-.94-2.25-2.12-2.25-.58 0-1.11.22-1.53.58-.42.36-.76.85-.93 1.43-.08.28-.06.57.06.83.12.26.34.46.6.56.26.1.55.08.8-.05.87-.43 1.44-1.31 1.44-2.28 0-.54-.23-1.04-.62-1.43-.39-.39-.9-.62-1.45-.62-.66 0-1.26.26-1.73.7-.47.44-.82 1.04-1 1.71-.18.67-.09 1.37.24 1.98.33.61.87 1.11 1.54 1.41.67.3 1.41.45 2.17.45 1.69 0 3.26-.69 4.49-1.89 1.23-1.2 1.91-2.81 1.91-4.53 0-.74-.12-1.45-.35-2.12-.23-.67-.57-1.27-1-1.78-.43-.51-.97-.92-1.61-1.18z"/>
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
  background: var(--color-gray-200);
}

.header {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: var(--z-index-dropdown);
  transition: all var(--transition-normal) cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.header-scrolled {
  background: rgba(255, 255, 255, 0.98);
  box-shadow: var(--shadow-md);
}

.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  transition: all var(--transition-normal) cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.header-scrolled .header-top {
  padding: 8px 0;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: all var(--transition-normal);
}

.logo:hover {
  transform: scale(1.02);
}

.logo-icon {
  width: 28px;
  height: 28px;
  background: linear-gradient(135deg, var(--color-primary), #5856d6);
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 113, 227, 0.3);
  transition: all var(--transition-normal);
}

.header-scrolled .logo-icon {
  width: 24px;
  height: 24px;
}

.logo-icon svg {
  width: 16px;
  height: 16px;
  fill: white;
}

.logo:hover .logo-icon {
  transform: rotate(5deg);
  box-shadow: 0 4px 16px rgba(0, 113, 227, 0.4);
}

.logo-text {
  font-size: 1.25rem;
  font-weight: var(--font-weight-bold);
  color: var(--color-gray-900);
  letter-spacing: 0.5px;
  transition: all var(--transition-normal);
}

.header-scrolled .logo-text {
  font-size: 1.1rem;
}

.nav ul {
  display: flex;
  list-style: none;
  gap: 28px;
  margin: 0;
  padding: 0;
}

.nav-link {
  text-decoration: none;
  color: var(--color-gray-900);
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-sm);
  letter-spacing: 0.01em;
  transition: all var(--transition-normal);
  position: relative;
  padding: 6px 0;
}

.nav-link:hover {
  color: var(--color-primary);
}

.nav-link::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  border-radius: 1px;
  transform: translateX(-50%);
  transition: width var(--transition-normal);
}

.nav-link:hover::before {
  width: 100%;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 10px;
  border-radius: var(--radius-md);
  color: var(--color-gray-900);
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn:hover {
  background: rgba(0, 113, 227, 0.08);
  transform: translateY(-1px);
}

.action-btn:active {
  transform: scale(0.98);
}

.user-menu {
  position: relative;
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--color-gray-100);
  box-shadow: var(--shadow-lg);
  border-radius: var(--radius-lg);
  padding: 8px 0;
  min-width: 180px;
  z-index: var(--z-index-modal);
  border: 1px solid rgba(0, 0, 0, 0.08);
  animation: dropdownIn var(--transition-normal) ease-out;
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
  color: var(--color-gray-900);
  font-size: var(--font-size-sm);
  transition: all var(--transition-fast);
}

.dropdown-link:hover {
  background: rgba(0, 113, 227, 0.05);
  color: var(--color-primary);
}

.dropdown-divider {
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
  margin: 8px 0;
}

.cart-btn {
  position: relative;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-full);
  min-width: 22px;
  height: 22px;
  font-size: 11px;
  font-weight: var(--font-weight-semibold);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  box-shadow: 0 2px 8px rgba(0, 113, 227, 0.4);
  animation: cartPulse var(--transition-normal);
}

@keyframes cartPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.15); }
}

.mobile-nav {
  background: var(--color-gray-100);
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  padding: 16px 0;
  animation: slideDown var(--transition-normal) ease-out;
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
  gap: 8px;
  padding: 0;
}

.mobile-nav .nav-link {
  display: block;
  padding: 12px 0;
  font-size: var(--font-size-base);
}

.back-to-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 48px;
  height: 48px;
  background: var(--color-gray-900);
  color: var(--color-gray-100);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-index-dropdown);
  box-shadow: var(--shadow-lg);
  transition: all var(--transition-normal);
  opacity: 0;
  transform: translateY(20px);
}

.back-to-top:hover {
  background: var(--color-primary);
  transform: translateY(-2px);
}

.back-to-top:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.3);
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
  transition: opacity var(--transition-normal) ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.footer {
  background: var(--color-gray-100);
  padding: 60px 0 30px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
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
  gap: 8px;
  margin-bottom: 16px;
}

.footer-logo-icon {
  width: 32px;
  height: 32px;
}

.footer-title {
  font-size: 1.25rem;
  font-weight: var(--font-weight-bold);
  color: var(--color-gray-900);
  margin: 0;
}

.footer-text {
  font-size: var(--font-size-sm);
  color: var(--color-gray-500);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.footer-desc {
  font-size: var(--font-size-sm);
  color: var(--color-gray-600);
  margin: 0;
}

.footer-text-sm {
  font-size: var(--font-size-xs);
  color: var(--color-gray-600);
  margin-bottom: 12px;
}

.footer-subtitle {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-900);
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
  color: var(--color-gray-600);
  text-decoration: none;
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
  background: rgba(0, 0, 0, 0.05);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-gray-700);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.social-link:hover {
  background: rgba(0, 113, 227, 0.1);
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
  border: 1px solid var(--color-gray-400);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  background: var(--color-gray-200);
  transition: all var(--transition-fast);
}

.newsletter-input:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-gray-100);
  box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.1);
}

.newsletter-btn {
  padding: 12px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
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
  border-top: 1px solid rgba(0, 0, 0, 0.08);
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
  font-size: var(--font-size-xs);
  color: var(--color-gray-500);
  margin: 0;
}

.footer-links-inline {
  display: flex;
  gap: 16px;
}

.footer-link-sm {
  font-size: var(--font-size-xs);
  color: var(--color-gray-600);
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
  font-size: 10px;
  font-weight: var(--font-weight-semibold);
  color: var(--color-gray-500);
  background: rgba(0, 0, 0, 0.05);
  padding: 4px 8px;
  border-radius: 4px;
}

@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }
  
  .header-top {
    padding: 10px 0;
  }
  
  .action-btn {
    padding: 8px;
  }
  
  .main {
    padding: 30px 0;
  }
  
  .footer {
    padding: 40px 0 20px;
  }
  
  .footer-content {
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
    padding: 8px 0;
  }
  
  .logo-text {
    font-size: 1.1rem;
  }
  
  .action-btn {
    padding: 6px;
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
    min-width: 20px;
    height: 20px;
    font-size: 10px;
    top: -6px;
    right: -6px;
  }
}

@media (prefers-color-scheme: dark) {
  .app {
    background: var(--color-gray-200);
  }
  
  .header {
    background: rgba(29, 29, 31, 0.85);
    border-bottom-color: rgba(255, 255, 255, 0.08);
  }
  
  .header-scrolled {
    background: rgba(29, 29, 31, 0.98);
  }
  
  .logo-text {
    color: var(--color-gray-900);
  }
  
  .nav-link {
    color: var(--color-gray-900);
  }
  
  .nav-link:hover {
    color: var(--color-primary);
  }
  
  .action-btn {
    color: var(--color-gray-900);
  }
  
  .action-btn:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  
  .mobile-nav {
    background: var(--color-gray-100);
    border-top-color: rgba(255, 255, 255, 0.08);
  }
  
  .mobile-nav .nav-link {
    color: var(--color-gray-900);
  }
  
  .user-dropdown {
    background: var(--color-gray-100);
    border-color: rgba(255, 255, 255, 0.08);
  }
  
  .dropdown-link {
    color: var(--color-gray-900);
  }
  
  .dropdown-link:hover {
    background: rgba(0, 113, 227, 0.1);
    color: var(--color-primary);
  }
  
  .dropdown-divider {
    background: rgba(255, 255, 255, 0.08);
  }
  
  .footer {
    background: var(--color-gray-100);
    border-top-color: rgba(255, 255, 255, 0.08);
  }
  
  .footer-title {
    color: var(--color-gray-900);
  }
  
  .footer-subtitle {
    color: var(--color-gray-900);
  }
  
  .footer-links a {
    color: var(--color-gray-600);
  }
  
  .footer-links a:hover {
    color: var(--color-primary);
  }
  
  .social-link {
    background: rgba(255, 255, 255, 0.05);
    color: var(--color-gray-800);
  }
  
  .social-link:hover {
    background: rgba(0, 113, 227, 0.2);
    color: var(--color-primary);
  }
  
  .newsletter-input {
    background: var(--color-gray-200);
    color: var(--color-gray-900);
    border-color: var(--color-gray-400);
  }
  
  .newsletter-input:focus {
    border-color: var(--color-primary);
    background: var(--color-gray-100);
  }
  
  .footer-copyright {
    color: var(--color-gray-500);
  }
  
  .footer-link-sm {
    color: var(--color-gray-600);
  }
  
  .payment-icon {
    color: var(--color-gray-500);
    background: rgba(255, 255, 255, 0.05);
  }
  
  .back-to-top {
    background: var(--color-gray-800);
    color: var(--color-gray-100);
  }
}
</style>