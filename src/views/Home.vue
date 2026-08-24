<template>
  <div class="home">
    <!-- HERO CAROUSEL -->
    <section class="hero">
      <div
        class="hero-carousel"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
        @mouseenter="pauseCarousel"
        @mouseleave="resumeCarousel"
      >
        <div
          v-for="(slide, index) in slides"
          :key="index"
          class="carousel-slide"
          :class="{ active: index === currentSlide }"
          :style="{ backgroundImage: `url(${slide.image})` }"
        >
          <div class="carousel-overlay"></div>
          <div class="container">
            <div class="hero-content" :key="'content-' + index" v-if="index === currentSlide">
              <h1 class="hero-title">{{ slide.title }}</h1>
              <h2 class="hero-subtitle">{{ slide.subtitle }}</h2>
              <div class="hero-buttons">
                <router-link :to="slide.link" class="hero-btn primary" @click.stop @touchstart.stop @touchend.stop>{{ slide.primaryButton }}</router-link>
                <router-link v-if="slide.secondaryButton" :to="slide.secondaryLink" class="hero-btn secondary" @click.stop @touchstart.stop @touchend.stop>{{ slide.secondaryButton }}</router-link>
              </div>
            </div>
          </div>
        </div>
        <div class="carousel-indicators">
          <button
            v-for="(slide, index) in slides"
            :key="'ind-' + index"
            class="indicator"
            :class="{ active: index === currentSlide }"
            @click="currentSlide = index"
            @touchstart.stop
            @touchend.stop
            :aria-label="`Go to slide ${index + 1}`"
          ></button>
        </div>
      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section class="products">
      <div class="container">
        <h2 class="section-title scroll-animate">Featured Products</h2>
        <p class="section-subtitle scroll-animate">Handpicked favorites this season</p>

        <div class="filter-tabs scroll-animate">
          <button
            v-for="filter in seriesFilters"
            :key="filter.value"
            class="filter-tab"
            :class="{ active: activeFilter === filter.value }"
            @click="activeFilter = filter.value"
          >{{ filter.label }}</button>
        </div>

        <div class="product-grid">
          <div
            v-for="(product, index) in filteredProducts"
            :key="product.id"
            class="product-card scroll-animate"
            :data-delay="(index * 0.1) + 0.3"
          >
            <router-link :to="`/product/${product.id}`" class="product-link">
              <div class="product-image-container">
                <img :src="product.image" :alt="product.name" class="product-image" :loading="index < 4 ? 'eager' : 'lazy'" decoding="async" width="400" height="300" :fetchpriority="index < 2 ? 'high' : 'auto'">
                <span class="series-tag" :style="{ background: getSeriesColor(product.series) }">{{ getSeriesLabel(product.series) }}</span>
                <div class="product-overlay">
                  <button class="quick-add" @click.stop="addToCart(product)">Add to Cart</button>
                </div>
              </div>
              <div class="product-info">
                <h3 class="product-name">{{ product.name }}</h3>
                <p class="product-price">${{ product.price }} USD</p>
              </div>
            </router-link>
          </div>
        </div>

        <div class="view-all-wrap scroll-animate">
          <router-link to="/catalog" class="btn btn-primary btn-lg">View All Products</router-link>
        </div>
      </div>
    </section>

    <!-- PRODUCT SERIES -->
    <section class="series">
      <div class="container">
        <h2 class="section-title scroll-animate">Explore Our Series</h2>

        <div class="series-grid">
          <div
            v-for="(item, i) in seriesCards"
            :key="item.title"
            class="series-card scroll-animate"
            :data-delay="i * 0.15"
          >
            <router-link :to="item.link" class="series-link">
              <div class="series-image">
                <img :src="item.image" :alt="item.title" :loading="i < 2 ? 'eager' : 'lazy'" decoding="async" width="400" height="300">
              </div>
              <div class="series-info">
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
                <span class="shop-now">Shop Now →</span>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- CORE ADVANTAGES -->
    <section class="advantages">
      <div class="container">
        <h2 class="section-title scroll-animate">Why Choose TICORE</h2>

        <div class="advantages-grid">
          <div
            v-for="(adv, i) in advantages"
            :key="adv.title"
            class="advantage-item scroll-animate"
            :data-delay="i * 0.12"
          >
            <div class="advantage-icon" :style="{ background: adv.bg }">
              <svg v-if="adv.icon === 'check'" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              <svg v-else-if="adv.icon === 'thermometer'" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
              </svg>
              <svg v-else-if="adv.icon === 'brush'" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/>
                <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>
              </svg>
              <svg v-else-if="adv.icon === 'droplet'" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
              </svg>
            </div>
            <h3>{{ adv.title }}</h3>
            <p>{{ adv.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- #TICOREDAILY CUSTOMER GALLERY -->
    <section class="gallery">
      <div class="container">
        <h2 class="section-title scroll-animate">#TicoreDaily</h2>
        <p class="section-subtitle scroll-animate">Real photos from real customers</p>

        <div class="gallery-grid">
          <div
            v-for="(img, i) in galleryImages"
            :key="img"
            class="gallery-item scroll-animate"
            :data-delay="(i * 0.1) + 0.2"
          >
            <img :src="img" :alt="`Customer photo ${i + 1}`" loading="lazy" decoding="async" width="400" height="400">
          </div>
        </div>

        <div class="shop-look-wrap scroll-animate">
          <router-link to="/catalog" class="shop-look-btn">Shop the Look</router-link>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter">
      <div class="container">
        <div class="newsletter-card scroll-animate">
          <h2>Subscribe & Get 10% OFF Your First Order</h2>
          <p>Be the first to know about new arrivals and exclusive offers</p>
          <form class="newsletter-form" @submit.prevent="subscribe">
            <input type="email" v-model="email" placeholder="Enter your email" class="newsletter-input" required>
            <button type="submit" class="btn btn-primary btn-lg">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import request from '../api/config';
import { getProductImage } from '../utils/productImages';

export default {
  name: 'Home',
  data() {
    return {
      products: [],
      currentSlide: 0,
      carouselTimer: null,
      observer: null,
      touchStartX: 0,
      touchMoveX: 0,
      swipeDetected: false,
      isPaused: false,
      activeFilter: 'all',
      email: '',
      slides: [
        {
          title: 'Colorful Tumblers for Your Everyday Life',
          subtitle: 'Multiple stylish series & colors available',
          image: '/images/products/product-2.jpg',
          link: '/catalog?category=straw-cup',
          primaryButton: 'Shop Now',
          secondaryLink: '/catalog',
          secondaryButton: 'Explore Colors'
        },
        {
          title: 'Hot Girl Collection is Here',
          subtitle: 'Bold designs for the fearless you',
          image: '/images/products/product-3.jpg',
          link: '/catalog?series=sweet-cool',
          primaryButton: 'Shop the Series',
          secondaryLink: '/catalog',
          secondaryButton: 'View All'
        },
        {
          title: '24H Cold & Heat Preservation',
          subtitle: 'Vacuum insulated. Built to last.',
          image: '/images/products/product-12.jpg',
          link: '/catalog?series=fantasy-theme',
          primaryButton: 'Discover More',
          secondaryLink: '/about',
          secondaryButton: 'Why TICORE'
        }
      ],
      seriesFilters: [
        { label: 'All', value: 'all' },
        { label: 'Thermos Cup', value: 'category:tumbler' },
        { label: 'Straw Cup', value: 'category:straw-cup' },
        { label: 'Summer Series', value: 'series:summer-cool' },
        { label: 'Hot Girl Series', value: 'series:sweet-cool' }
      ],
      seriesCards: [
        {
          title: 'Summer Cool',
          description: 'Refreshing stripes and fruit patterns for sunny days',
          image: '/images/products/product-1.jpg',
          link: '/catalog?series=summer-cool'
        },
        {
          title: 'Hot Girl',
          description: 'Bold, vibrant designs that express your personality',
          image: '/images/products/product-3.jpg',
          link: '/catalog?series=sweet-cool'
        },
        {
          title: 'Elegant Floral',
          description: 'Refined floral designs for the sophisticated lifestyle',
          image: '/images/products/product-7.jpg',
          link: '/catalog?series=elegant-floral'
        },
        {
          title: 'Fantasy Theme',
          description: 'Magical designs from starry nights to desert adventures',
          image: '/images/products/product-12.jpg',
          link: '/catalog?series=fantasy-theme'
        }
      ],
      advantages: [
        {
          icon: 'check',
          title: '316 Food-grade Stainless Steel',
          description: 'Premium material, safe and durable for everyday use',
          bg: 'linear-gradient(135deg, #F5A623 0%, #E89A1C 100%)'
        },
        {
          icon: 'thermometer',
          title: '24H Cold & Heat Preservation',
          description: 'Vacuum insulated to keep drinks cold or hot longer',
          bg: 'linear-gradient(135deg, #FFD9B3 0%, #FFB3C1 100%)'
        },
        {
          icon: 'brush',
          title: 'Original Printed Pattern, No Peeling',
          description: 'High-quality printing technology that lasts and lasts',
          bg: 'linear-gradient(135deg, #A5D6A7 0%, #81C784 100%)'
        },
        {
          icon: 'droplet',
          title: 'Leak-proof & Portable Design',
          description: 'Tight-sealed lids make it perfect for travel and daily carry',
          bg: 'linear-gradient(135deg, #FFB3C1 0%, #FFC8D6 100%)'
        }
      ],
      galleryImages: [
        '/images/products/product-1.jpg',
        '/images/products/product-2.jpg',
        '/images/products/product-3.jpg',
        '/images/products/product-4.jpg',
        '/images/products/product-5.jpg',
        '/images/products/product-6.jpg'
      ]
    }
  },
  created() {
    // 转换静态图片路径为 Vite 处理后的正确 URL
    this.slides = this.slides.map(s => ({ ...s, image: getProductImage(s.image) }))
    this.seriesCards = this.seriesCards.map(c => ({ ...c, image: getProductImage(c.image) }))
    this.galleryImages = this.galleryImages.map(p => getProductImage(p))
  },
  computed: {
    filteredProducts() {
      if (this.activeFilter === 'all') {
        return this.products
      }
      // 解析筛选值，支持 'category:xxx' 和 'series:xxx' 格式
      const [type, value] = this.activeFilter.split(':')
      if (type === 'category') {
        // 按 category 筛选，tumbler 需要包含 'tumbler' 和 'large-tumbler'
        if (value === 'tumbler') {
          return this.products.filter(p => p.category === 'tumbler' || p.category === 'large-tumbler')
        }
        return this.products.filter(p => p.category === value)
      } else if (type === 'series') {
        // 按 series 筛选
        return this.products.filter(p => p.series === value)
      }
      return this.products
    }
  },
  watch: {
    activeFilter() {
      // 筛选变化后，重新触发产品卡片动画
      this.$nextTick(() => {
        setTimeout(() => {
          // Re-observe new product cards and force animate-in for visible ones
          const productCards = document.querySelectorAll('.product-card.scroll-animate')
          productCards.forEach(el => {
            el.classList.remove('animate-in')
            // Force reflow then add animate-in to trigger transition
            void el.offsetHeight
            el.classList.add('animate-in')
          })
          // Also ensure other scroll-animate elements in viewport are visible
          const otherElements = document.querySelectorAll('.scroll-animate:not(.product-card)')
          otherElements.forEach(el => {
            if (!el.classList.contains('animate-in')) {
              const rect = el.getBoundingClientRect()
              if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('animate-in')
              }
            }
          })
        }, 50)
      })
    }
  },
  mounted() {
    this.loadProducts()
    this.startCarousel()
    this.initScrollAnimation()
  },
  beforeUnmount() {
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer)
    }
    if (this.observer) {
      this.observer.disconnect()
    }
  },
  methods: {
    initScrollAnimation() {
      const options = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
      }

      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      }, options)

      setTimeout(() => {
        document.querySelectorAll('.scroll-animate').forEach(el => {
          this.observer.observe(el)
        })
      }, 100)
    },
    startCarousel() {
      this.carouselTimer = setInterval(() => {
        if (!this.isPaused) {
          this.nextSlide()
        }
      }, 5000)
    },
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length
    },
    pauseCarousel() {
      this.isPaused = true
    },
    resumeCarousel() {
      this.isPaused = false
    },
    handleTouchStart(e) {
      if (e.target.closest('.hero-buttons') || e.target.closest('.hero-btn') || e.target.closest('.indicator')) {
        this.touchStartX = 0
        this.touchMoveX = 0
        this.swipeDetected = false
        return;
      }
      this.touchStartX = e.changedTouches[0].screenX
      this.touchMoveX = e.changedTouches[0].screenX
      this.swipeDetected = false
    },
    handleTouchMove(e) {
      if (e.target.closest('.hero-buttons') || e.target.closest('.hero-btn') || e.target.closest('.indicator')) {
        return;
      }
      this.touchMoveX = e.changedTouches[0].screenX
      
      if (!this.swipeDetected && this.touchStartX !== this.touchMoveX) {
        const diff = this.touchStartX - this.touchMoveX
        if (Math.abs(diff) > 10) {
          this.swipeDetected = true
          e.preventDefault()
        }
      }
    },
    handleTouchEnd(e) {
      if (e.target.closest('.hero-buttons') || e.target.closest('.hero-btn') || e.target.closest('.indicator')) {
        this.touchStartX = 0
        this.touchMoveX = 0
        this.swipeDetected = false
        return
      }
      if (this.swipeDetected && this.touchStartX !== this.touchMoveX) {
        const diff = this.touchStartX - this.touchMoveX
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            this.nextSlide()
          } else {
            this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length
          }
        }
      }
      this.touchStartX = 0
      this.touchMoveX = 0
      this.swipeDetected = false
    },
    async loadProducts() {
      try {
        const response = await request('/api/products')
        const data = await response.json()
        this.products = data.map(p => ({ ...p, image: getProductImage(p.image) }))
      } catch (error) {
        console.error('Error loading products:', error)
        this.products = [
          { id: 1, name: 'Striped Star Thermal Flask', price: 26.99, image: getProductImage('/images/products/product-1.jpg'), series: 'summer-cool', category: 'tumbler' },
          { id: 2, name: 'Fruit Party Straw Cup', price: 29.99, image: getProductImage('/images/products/product-2.jpg'), series: 'summer-cool', category: 'straw-cup' },
          { id: 3, name: 'Hot Girl Large Thermal Flask', price: 34.99, image: getProductImage('/images/products/product-3.jpg'), series: 'sweet-cool', category: 'large-tumbler' },
          { id: 4, name: 'Punk Rivet Thermal Flask', price: 28.99, image: getProductImage('/images/products/product-4.jpg'), series: 'sweet-cool', category: 'tumbler' },
          { id: 5, name: 'Ballet Lace Bow Thermal Flask', price: 27.99, image: getProductImage('/images/products/product-5.jpg'), series: 'girly-dream', category: 'tumbler' },
          { id: 6, name: 'Cute Bunny Bow Thermal Flask', price: 24.99, image: getProductImage('/images/products/product-6.jpg'), series: 'girly-dream', category: 'tumbler' },
          { id: 7, name: 'Lily Floral Thermal Flask', price: 29.99, image: getProductImage('/images/products/product-7.jpg'), series: 'elegant-floral', category: 'tumbler' },
          { id: 8, name: 'Spring Garden Ceramic Mug', price: 19.99, image: getProductImage('/images/products/product-8.jpg'), series: 'elegant-floral', category: 'mug' }
        ]
      }
      // 数据加载完成后，触发产品卡片的滚动动画
      this.$nextTick(() => {
        setTimeout(() => {
          const elements = document.querySelectorAll('.scroll-animate')
          elements.forEach(el => {
            if (!el.classList.contains('animate-in')) {
              // 如果元素在视口内，直接添加 animate-in
              const rect = el.getBoundingClientRect()
              if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('animate-in')
              }
            }
          })
        }, 100)
      })
    },
    addToCart(product) {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const existingItem = cart.find(item => item.id === product.id)
      if (existingItem) {
        existingItem.quantity++
      } else {
        cart.push({ ...product, quantity: 1 })
      }
      localStorage.setItem('cart', JSON.stringify(cart))
      this.$emit('update-cart')
      alert('Added to cart!')
    },
    filterProducts() {
      return this.filteredProducts
    },
    getSeriesColor(series) {
      const colors = {
        'summer-cool': 'linear-gradient(135deg, #FFF3E0 0%, #FFE8CC 100%)',
        'sweet-cool': 'linear-gradient(135deg, #FFE8EE 0%, #FFB3C1 100%)',
        'elegant-floral': 'linear-gradient(135deg, #F3E8FF 0%, #D1B3FF 100%)',
        'fantasy-theme': 'linear-gradient(135deg, #E8F0FE 0%, #B3D4FC 100%)',
        'tumbler': 'linear-gradient(135deg, #E8F5E9 0%, #A5D6A7 100%)',
        'straw-cup': 'linear-gradient(135deg, #FFF3E0 0%, #FFD9B3 100%)'
      }
      return colors[series] || 'linear-gradient(135deg, #FFF3E0 0%, #FFE8CC 100%)'
    },
    getSeriesLabel(series) {
      const labels = {
        'summer-cool': 'Summer Cool',
        'sweet-cool': 'Hot Girl',
        'elegant-floral': 'Elegant Floral',
        'fantasy-theme': 'Fantasy',
        'tumbler': 'Thermos',
        'straw-cup': 'Straw Cup'
      }
      return labels[series] || 'TICORE'
    },
    subscribe() {
      if (this.email) {
        alert('Thanks for subscribing! Check your inbox for a 10% discount code.')
        this.email = ''
      }
    }
  }
}
</script>

<style scoped>
/* ===== HERO CAROUSEL ===== */
.hero {
  position: relative;
  overflow: hidden;
  height: 70vh;
  min-height: 500px;
}

.hero-carousel {
  position: relative;
  height: 100%;
  touch-action: manipulation;
}

.carousel-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.carousel-slide.active {
  opacity: 1;
  pointer-events: auto;
}

.carousel-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%);
  z-index: 1;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  text-align: center;
  animation: heroFadeIn 0.9s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes heroFadeIn {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 5vw, 3.75rem);
  font-weight: var(--weight-bold);
  color: var(--color-text-inverse);
  margin-bottom: var(--space-md);
  text-shadow: 0 2px 12px rgba(0,0,0,0.4);
  letter-spacing: -0.02em;
  line-height: var(--line-height-tight);
}

.hero-subtitle {
  font-family: var(--font-body);
  font-size: clamp(1rem, 2vw, 1.5rem);
  font-weight: var(--weight-regular);
  color: var(--color-text-inverse);
  margin-bottom: var(--space-xl);
  text-shadow: 0 2px 8px rgba(0,0,0,0.35);
}

.hero-buttons {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
  pointer-events: auto;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-sm) var(--space-xl);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-weight: var(--weight-medium);
  font-size: var(--font-size-sm);
  text-decoration: none;
  transition: all var(--transition-base);
  min-width: 140px;
  min-height: 44px;
  text-align: center;
  cursor: pointer;
  border: none;
  pointer-events: auto;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

.hero-btn.primary {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%);
  color: white;
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.35);
}

.hero-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 166, 35, 0.45);
  color: white;
}

.hero-btn.secondary {
  background: rgba(255, 255, 255, 0.95);
  color: var(--color-text-primary);
  border: 1.5px solid rgba(255, 255, 255, 0.5);
}

.hero-btn.secondary:hover {
  background: white;
  transform: translateY(-2px);
  color: var(--color-primary);
}

.carousel-indicators {
  position: absolute;
  bottom: var(--space-xl);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 3;
}

.indicator {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.45);
  border: none;
  cursor: pointer;
  transition: all var(--transition-base);
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  min-height: 20px;
  min-width: 20px;
}

.indicator:hover {
  background: rgba(255, 255, 255, 0.7);
}

.indicator.active {
  background: white;
  width: 28px;
  border-radius: 6px;
}

/* ===== SECTION SHARED ===== */
.products,
.series,
.advantages,
.gallery {
  padding: var(--space-4xl) 0;
}

.products {
  background: var(--color-bg);
}

.series {
  background: var(--color-surface);
}

.advantages {
  background: var(--color-cream);
}

.gallery {
  background: var(--color-surface);
}

.section-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: var(--space-sm);
}

.section-subtitle {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  text-align: center;
  margin-bottom: var(--space-2xl);
}

/* ===== FEATURED PRODUCTS ===== */
.filter-tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-3xl);
}

.filter-tab {
  padding: var(--space-xs) var(--space-lg);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  cursor: pointer;
  transition: all var(--transition-base);
}

.filter-tab:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-tab.active {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%);
  color: white;
  border-color: var(--color-primary);
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.3);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xl);
}

.product-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

.product-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.product-image-container {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.series-tag {
  position: absolute;
  top: var(--space-sm);
  left: var(--space-sm);
  padding: 3px 12px;
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-medium);
  color: var(--color-primary);
  z-index: 2;
}

.product-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.35);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: var(--space-lg);
  opacity: 0;
  transition: opacity var(--transition-base);
  z-index: 1;
  pointer-events: none;
}

.product-card:hover .product-overlay {
  opacity: 1;
  pointer-events: auto;
}

.quick-add {
  padding: var(--space-sm) var(--space-xl);
  background: white;
  color: var(--color-text-primary);
  border: none;
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-weight: var(--weight-medium);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: all var(--transition-base);
  transform: translateY(100%);
  opacity: 0;
  white-space: nowrap;
  pointer-events: none;
}

.product-card:hover .quick-add {
  transform: translateY(0);
  opacity: 1;
  pointer-events: auto;
}

.quick-add:hover {
  background: var(--color-primary);
  color: white;
  transform: translateY(-2px);
}

.product-info {
  padding: var(--space-md) var(--space-lg) var(--space-lg);
}

.product-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: 4px;
  line-height: var(--line-height-tight);
  letter-spacing: -0.01em;
}

.product-price {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-primary);
  margin: 0;
}

.view-all-wrap {
  text-align: center;
  margin-top: var(--space-3xl);
}

/* ===== PRODUCT SERIES ===== */
.series-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xl);
}

.series-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.series-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.series-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.series-image {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
}

.series-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.series-card:hover .series-image img {
  transform: scale(1.08);
}

.series-info {
  padding: var(--space-lg);
}

.series-info h3 {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: 4px;
}

.series-info p {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-sm);
  line-height: var(--line-height-normal);
}

.shop-now {
  display: inline-block;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-primary);
  transition: transform var(--transition-base);
}

.series-card:hover .shop-now {
  transform: translateX(4px);
}

/* ===== CORE ADVANTAGES ===== */
.advantages-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xl);
}

.advantage-item {
  text-align: center;
  padding: var(--space-xl) var(--space-md);
}

.advantage-icon {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--space-lg);
  box-shadow: var(--shadow-sm);
}

.advantage-icon svg {
  width: 28px;
  height: 28px;
}

.advantage-item h3 {
  font-family: var(--font-heading);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
}

.advantage-item p {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
  line-height: var(--line-height-relaxed);
}

/* ===== CUSTOMER GALLERY ===== */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
}

.gallery-item {
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 1 / 1;
  transition: transform var(--transition-base);
}

.gallery-item:hover {
  transform: scale(1.03);
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.shop-look-wrap {
  text-align: center;
  margin-top: var(--space-3xl);
}

.shop-look-btn {
  display: inline-block;
  padding: var(--space-sm) var(--space-xl);
  background: transparent;
  color: var(--color-primary);
  border: 1.5px solid var(--color-primary);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-weight: var(--weight-medium);
  font-size: var(--font-size-sm);
  text-decoration: none;
  transition: all var(--transition-base);
}

.shop-look-btn:hover {
  background: var(--color-primary);
  color: white;
  transform: translateY(-2px);
}

/* ===== NEWSLETTER ===== */
.newsletter {
  padding: var(--space-3xl) 0 var(--space-4xl);
}

.newsletter-card {
  background: linear-gradient(135deg, #FFF8F0 0%, #FFE8EE 100%);
  border-radius: var(--radius-xl);
  padding: var(--space-4xl) var(--space-xl);
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.newsletter-card h2 {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
}

.newsletter-card p {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-xl);
}

.newsletter-form {
  display: flex;
  gap: var(--space-sm);
  max-width: 480px;
  margin: 0 auto;
}

.newsletter-input {
  flex: 1;
  padding: var(--space-sm) var(--space-lg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background: white;
  transition: all var(--transition-fast);
}

.newsletter-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(245, 166, 35, 0.15);
}

/* ===== SCROLL ANIMATION ===== */
.scroll-animate {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.7s var(--ease-smooth), transform 0.7s var(--ease-smooth);
}

.scroll-animate.animate-in {
  opacity: 1;
  transform: translateY(0);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .product-grid,
  .series-grid,
  .advantages-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    height: 60vh;
    min-height: 420px;
  }

  .products,
  .series,
  .advantages,
  .gallery {
    padding: var(--space-3xl) 0;
  }

  .newsletter {
    padding: var(--space-2xl) 0 var(--space-3xl);
  }

  .newsletter-card {
    padding: var(--space-2xl) var(--space-lg);
  }

  .newsletter-card h2 {
    font-size: var(--font-size-2xl);
  }

  .product-grid,
  .series-grid,
  .advantages-grid {
    grid-template-columns: 1fr;
    gap: var(--space-lg);
  }

  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 1fr;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .newsletter-input {
    width: 100%;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .hero-btn {
    width: 200px;
  }

  .filter-tabs {
    gap: var(--space-xs);
  }

  .filter-tab {
    padding: var(--space-xs) var(--space-md);
    font-size: var(--font-size-xs);
  }
}

@media (max-width: 480px) {
  .hero {
    height: 55vh;
    min-height: 380px;
  }

  .section-title {
    font-size: var(--font-size-2xl);
  }

  .gallery-grid {
    grid-template-columns: 1fr;
    grid-auto-rows: auto;
  }

  .gallery-item {
    aspect-ratio: 4 / 3;
  }
}
</style>