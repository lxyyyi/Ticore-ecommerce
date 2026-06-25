<template>
  <div class="home">
    <!-- 苹果风格的英雄区轮播 -->
    <section class="hero">
      <div class="hero-carousel">
        <div 
          v-for="(slide, index) in slides" 
          :key="index"
          class="carousel-slide"
          :class="{ active: index === currentSlide }"
          :style="{ backgroundImage: `url(${slide.image})` }"
        >
          <div class="carousel-overlay"></div>
          <div class="container">
            <div class="hero-content fade-in" :style="{ animationDelay: '0.3s' }">
              <h1 class="hero-title">{{ slide.title }}</h1>
              <h2 class="hero-subtitle">{{ slide.subtitle }}</h2>
              <div class="hero-buttons">
                <router-link :to="slide.link" class="hero-link primary">{{ slide.primaryButton }}</router-link>
                <router-link :to="slide.secondaryLink" class="hero-link secondary" v-if="slide.secondaryButton">{{ slide.secondaryButton }}</router-link>
              </div>
            </div>
          </div>
        </div>
        <div class="carousel-indicators">
          <button 
            v-for="(slide, index) in slides" 
            :key="index"
            class="indicator"
            :class="{ active: index === currentSlide }"
            @click="currentSlide = index"
            :aria-label="`Go to slide ${index + 1}`"
          ></button>
        </div>
      </div>
    </section>
    
    <!-- 精选产品 -->
    <section class="products">
      <div class="container">
        <h2 class="section-title scroll-animate">Featured Products</h2>
        <div class="product-grid">
          <div class="product-card scroll-animate hover-scale" v-for="(product, index) in products" :key="product.id" :data-delay="index * 0.1">
            <router-link :to="`/product/${product.id}`" class="product-link">
              <div class="product-image-container">
                <img :src="product.image" :alt="product.name" class="product-image" loading="lazy">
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
      </div>
    </section>
    
    <!-- 使用场景 -->
    <section class="scenes">
      <div class="container">
        <h2 class="section-title scroll-animate">Our Story</h2>
        <div class="scene-grid">
          <div class="scene-card scroll-animate hover-scale" data-delay="0.1">
            <router-link to="/beach" class="scene-link">
              <div class="scene-image-container">
                <img src="https://picsum.photos/600/400?random=10" alt="Beach Scene" loading="lazy">
                <div class="scene-overlay"></div>
              </div>
              <div class="scene-content">
                <h3>Beach</h3>
                <p>Enjoy your favorite drinks at the beach with our durable and stylish drinkware.</p>
                <span class="scene-link-text">Shop Collection →</span>
              </div>
            </router-link>
          </div>
          <div class="scene-card scroll-animate hover-scale" data-delay="0.2">
            <router-link to="/home" class="scene-link">
              <div class="scene-image-container">
                <img src="https://picsum.photos/600/400?random=11" alt="Home Scene" loading="lazy">
                <div class="scene-overlay"></div>
              </div>
              <div class="scene-content">
                <h3>Home</h3>
                <p>Elevate your home decor with our elegant and functional drinkware collection.</p>
                <span class="scene-link-text">Shop Collection →</span>
              </div>
            </router-link>
          </div>
          <div class="scene-card scroll-animate hover-scale" data-delay="0.3">
            <router-link to="/office" class="scene-link">
              <div class="scene-image-container">
                <img src="https://picsum.photos/600/400?random=12" alt="Office Scene" loading="lazy">
                <div class="scene-overlay"></div>
              </div>
              <div class="scene-content">
                <h3>Office</h3>
                <p>Stay hydrated throughout the day with our sleek and professional drinkware.</p>
                <span class="scene-link-text">Shop Collection →</span>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 产品系列 -->
    <section class="collections">
      <div class="container">
        <h2 class="section-title scroll-animate">Collections</h2>
        <div class="collection-grid">
          <div class="collection-card scroll-animate hover-scale" data-delay="0.1">
            <div class="collection-image-container">
              <img src="https://picsum.photos/600/400?random=13" alt="Mediterranean Series" loading="lazy">
              <div class="collection-overlay"></div>
            </div>
            <div class="collection-content">
              <h3 class="collection-title">Mediterranean Series</h3>
              <p class="collection-description">Inspired by the coastal beauty of the Mediterranean</p>
              <router-link to="/catalog?series=mediterranean" class="collection-link">Shop Now</router-link>
            </div>
          </div>
          <div class="collection-card scroll-animate hover-scale" data-delay="0.2">
            <div class="collection-image-container">
              <img src="https://picsum.photos/600/400?random=14" alt="Ashstone Series" loading="lazy">
              <div class="collection-overlay"></div>
            </div>
            <div class="collection-content">
              <h3 class="collection-title">Ashstone Series</h3>
              <p class="collection-description">Modern and minimalist design for everyday use</p>
              <router-link to="/catalog?series=ashstone" class="collection-link">Shop Now</router-link>
            </div>
          </div>
          <div class="collection-card scroll-animate hover-scale" data-delay="0.3">
            <div class="collection-image-container">
              <img src="https://picsum.photos/600/400?random=15" alt="Baroque Series" loading="lazy">
              <div class="collection-overlay"></div>
            </div>
            <div class="collection-content">
              <h3 class="collection-title">Baroque Series</h3>
              <p class="collection-description">Luxurious and ornate design for special occasions</p>
              <router-link to="/catalog?series=baroque" class="collection-link">Shop Now</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 品牌故事 -->
    <section class="brand-story">
      <div class="container">
        <div class="brand-content">
          <div class="brand-text scroll-animate">
            <h2 class="brand-title">Designed with passion</h2>
            <p class="brand-description">At TICORE, we believe that everyday objects should be both functional and beautiful. Our drinkware is crafted with the finest materials and attention to detail, ensuring that each piece not only serves its purpose but also adds elegance to your daily routine.</p>
            <router-link to="/about" class="brand-link">Learn More →</router-link>
          </div>
          <div class="brand-image scroll-animate" data-delay="0.2">
            <img src="https://picsum.photos/600/400?random=16" alt="Brand Story" loading="lazy">
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      products: [],
      currentSlide: 0,
      carouselTimer: null,
      observer: null,
      animatedElements: [],
      slides: [
        {
          title: 'RETRO BOHEMIAN.',
          subtitle: 'ELEGANCE VIBE.',
          image: 'https://picsum.photos/1200/600?random=1',
          link: '/catalog',
          primaryButton: 'Shop All',
          secondaryLink: '/about',
          secondaryButton: 'Learn More'
        },
        {
          title: 'It\'s hydration time!',
          subtitle: '24oz lockable flip-top insulated bottle',
          image: 'https://picsum.photos/1200/600?random=2',
          link: '/catalog?category=bottle',
          primaryButton: 'Shop Now',
          secondaryLink: '/product/2',
          secondaryButton: 'Learn More'
        },
        {
          title: 'Bright colors for a refreshing winter routine',
          subtitle: 'Multiple color options',
          image: 'https://picsum.photos/1200/600?random=3',
          link: '/catalog?series=splash-party',
          primaryButton: 'Shop Now',
          secondaryLink: '/catalog?filter=colorful',
          secondaryButton: 'Explore Colors'
        }
      ]
    }
  },
  mounted() {
    this.loadProducts()
    // 启动轮播
    this.startCarousel()
    // 初始化滚动动画观察器
    this.initScrollAnimation()
  },
  beforeUnmount() {
    // 清理轮播定时器
    if (this.carouselTimer) {
      clearInterval(this.carouselTimer)
    }
    // 清理观察器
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
        this.nextSlide()
      }, 5000)
    },
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length
    },
    async loadProducts() {
      try {
        const response = await fetch('http://localhost:5000/api/products')
        const data = await response.json()
        this.products = data
      } catch (error) {
        console.error('Error loading products:', error)
        // 使用本地数据作为备份
        this.products = [
          {
            id: 1,
            name: '50OZ MEDITERRANEAN WINE CHILLER',
            price: '$39.99 USD',
            image: 'https://picsum.photos/400/400?random=20'
          },
          {
            id: 2,
            name: '24OZ MEDITERRANEAN STYLE BOTTLE',
            price: '$32.99 USD',
            image: 'https://picsum.photos/400/400?random=21'
          },
          {
            id: 3,
            name: '16OZ MEDITERRANEAN STYLE BOTTLE',
            price: '$26.99 USD',
            image: 'https://picsum.photos/400/400?random=22'
          },
          {
            id: 4,
            name: '10OZ MEDITERRANEAN STYLE TUMBLER',
            price: '$19.99 USD',
            image: 'https://picsum.photos/400/400?random=23'
          },
          {
            id: 5,
            name: '50OZ ASHSTONE WINE CHILLER',
            price: '$39.99 USD',
            image: 'https://picsum.photos/400/400?random=24'
          },
          {
            id: 6,
            name: '24OZ ASHSTONE FLIP LID BOTTLE',
            price: '$32.99 USD',
            image: 'https://picsum.photos/400/400?random=25'
          },
          {
            id: 7,
            name: '16OZ ASHSTONE TUMBLER',
            price: '$23.99 USD',
            image: 'https://picsum.photos/400/400?random=26'
          },
          {
            id: 8,
            name: '10OZ ASHSTONE TUMBLER',
            price: '$19.99 USD',
            image: 'https://picsum.photos/400/400?random=27'
          }
        ]
      }
    },
    addToCart(product) {
      // 获取当前购物车
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      
      // 检查商品是否已在购物车中
      const existingItem = cart.find(item => item.id === product.id)
      
      if (existingItem) {
        // 增加数量
        existingItem.quantity++
      } else {
        // 添加新商品
        cart.push({
          ...product,
          quantity: 1
        })
      }
      
      // 保存到localStorage
      localStorage.setItem('cart', JSON.stringify(cart))
      
      // 触发购物车数量更新
      this.$emit('update-cart')
      
      // 提示用户
      alert('Added to cart!')
    }
  }
}
</script>

<style scoped>
/* 苹果风格的英雄区轮播 */
.hero {
  position: relative;
  overflow: hidden;
  height: 700px;
  min-height: 70vh;
}

.hero-carousel {
  position: relative;
  height: 100%;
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
  transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.carousel-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.2);
  z-index: 1;
}

.carousel-slide.active {
  opacity: 1;
}

.hero-content {
  text-align: center;
  z-index: 2;
  position: relative;
  max-width: 800px;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 16px;
  color: white;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  letter-spacing: -0.02em;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: white;
  margin-bottom: 32px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  font-weight: 400;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-link {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 500;
  font-size: 14px;
  line-height: 1.43;
  text-decoration: none;
  transition: all 0.2s ease;
  min-width: 120px;
  text-align: center;
}

.hero-link.primary {
  background: #0071e3;
  color: white;
}

.hero-link.primary:hover {
  background: #0077ed;
  transform: translateY(-1px);
}

.hero-link.secondary {
  background: rgba(255, 255, 255, 0.8);
  color: #1d1d1f;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.hero-link.secondary:hover {
  background: white;
  transform: translateY(-1px);
}

.carousel-indicators {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 3;
}

.indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

.indicator:hover {
  background: rgba(255, 255, 255, 0.8);
}

.indicator.active {
  background: white;
  width: 24px;
  border-radius: 6px;
}

/* 精选产品 */
.products {
  padding: 100px 0;
  background: #f5f5f7;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 60px;
  color: #1d1d1f;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 32px;
}

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.product-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.product-image-container {
  position: relative;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.quick-add {
  padding: 12px 24px;
  background: white;
  color: #1d1d1f;
  border: none;
  border-radius: 10px;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
}

.product-card:hover .quick-add {
  opacity: 1;
  transform: translateY(0);
}

.quick-add:hover {
  background: #f5f5f7;
  transform: translateY(-2px);
}

.product-info {
  padding: 20px;
}

.product-name {
  font-size: 1.1rem;
  font-weight: 500;
  color: #1d1d1f;
  margin-bottom: 8px;
  text-decoration: none;
  line-height: 1.4;
}

.product-price {
  color: #6e6e73;
  font-weight: 500;
  text-decoration: none;
  font-size: 1rem;
}

/* 使用场景 */
.scenes {
  padding: 100px 0;
  background: white;
}

.scene-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
}

.scene-card {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: white;
}

.scene-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.scene-image-container {
  position: relative;
  overflow: hidden;
  height: 250px;
}

.scene-image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.scene-card:hover .scene-image-container img {
  transform: scale(1.05);
}

.scene-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.scene-card:hover .scene-overlay {
  opacity: 1;
}

.scene-content {
  padding: 24px;
  position: relative;
  z-index: 1;
}

.scene-content h3 {
  font-size: 1.3rem;
  margin-bottom: 12px;
  color: #1d1d1f;
  font-weight: 600;
}

.scene-content p {
  color: #6e6e73;
  line-height: 1.6;
  margin-bottom: 16px;
  font-size: 14px;
}

.scene-link-text {
  display: inline-block;
  color: #0071e3;
  font-size: 14px;
  font-weight: 500;
  transition: transform 0.2s ease;
}

.scene-card:hover .scene-link-text {
  transform: translateX(4px);
}

/* 产品系列 */
.collections {
  padding: 100px 0;
  background: #f5f5f7;
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
}

.collection-card {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: white;
}

.collection-image-container {
  position: relative;
  overflow: hidden;
  height: 200px;
}

.collection-image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.collection-card:hover .collection-image-container img {
  transform: scale(1.05);
}

.collection-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.2) 100%);
}

.collection-content {
  padding: 24px;
}

.collection-title {
  font-size: 1.5rem;
  margin-bottom: 8px;
  color: #1d1d1f;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.collection-description {
  color: #6e6e73;
  margin-bottom: 20px;
  font-size: 14px;
  line-height: 1.6;
}

.collection-link {
  display: inline-block;
  padding: 10px 20px;
  background: #0071e3;
  color: white;
  text-decoration: none;
  border-radius: 10px;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.2s ease;
}

.collection-link:hover {
  background: #0077ed;
  transform: translateY(-1px);
  text-decoration: none;
  color: white;
}

/* 品牌故事 */
.brand-story {
  padding: 100px 0;
  background: white;
}

.brand-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.brand-text {
  max-width: 500px;
}

.brand-title {
  font-size: 2.5rem;
  margin-bottom: 24px;
  color: #1d1d1f;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.brand-description {
  color: #6e6e73;
  line-height: 1.6;
  margin-bottom: 32px;
  font-size: 16px;
}

.brand-link {
  display: inline-block;
  color: #0071e3;
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.brand-link:hover {
  transform: translateX(4px);
  text-decoration: underline;
}

.brand-image {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.brand-image img {
  width: 100%;
  height: auto;
  object-fit: cover;
}

/* 滚动动画 */
.scroll-animate {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.scroll-animate.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.scroll-animate[data-delay] {
  transition-delay: calc(var(--delay, 0s));
}

.scroll-animate[data-delay="0.1"] {
  --delay: 0.1s;
}

.scroll-animate[data-delay="0.2"] {
  --delay: 0.2s;
}

.scroll-animate[data-delay="0.3"] {
  --delay: 0.3s;
}

.scroll-animate[data-delay="0.4"] {
  --delay: 0.4s;
}

.scroll-animate[data-delay="0.5"] {
  --delay: 0.5s;
}

.scroll-animate[data-delay="0.6"] {
  --delay: 0.6s;
}

.scroll-animate[data-delay="0.7"] {
  --delay: 0.7s;
}

.scroll-animate[data-delay="0.8"] {
  --delay: 0.8s;
}

/* 英雄区动画 */
.hero-content {
  opacity: 0;
  animation: heroFadeIn 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: 0.3s;
}

@keyframes heroFadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-title {
  animation: titleSlideIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: 0.5s;
  opacity: 0;
}

@keyframes titleSlideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
    letter-spacing: 0.1em;
  }
  to {
    opacity: 1;
    transform: translateY(0);
    letter-spacing: -0.02em;
  }
}

.hero-subtitle {
  animation: subtitleFadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: 0.7s;
  opacity: 0;
}

@keyframes subtitleFadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-buttons {
  animation: buttonsSlideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: 0.9s;
  opacity: 0;
}

@keyframes buttonsSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 产品卡片入场动画 */
.product-card.scroll-animate.animate-in {
  animation: productCardIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes productCardIn {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 场景卡片入场动画 */
.scene-card.scroll-animate.animate-in {
  animation: sceneCardIn 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes sceneCardIn {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 收藏卡片入场动画 */
.collection-card.scroll-animate.animate-in {
  animation: collectionCardIn 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes collectionCardIn {
  from {
    opacity: 0;
    transform: translateY(30px) rotateX(-5deg);
  }
  to {
    opacity: 1;
    transform: translateY(0) rotateX(0);
  }
}

/* 品牌故事动画 */
.brand-text.scroll-animate.animate-in {
  animation: brandTextIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes brandTextIn {
  from {
    opacity: 0;
    transform: translateX(-40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.brand-image.scroll-animate.animate-in {
  animation: brandImageIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes brandImageIn {
  from {
    opacity: 0;
    transform: translateX(40px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .hero {
    height: 600px;
  }
  
  .hero-title {
    font-size: 3.5rem;
  }
  
  .brand-content {
    gap: 40px;
  }
}

@media (max-width: 768px) {
  .hero {
    height: 500px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.25rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .hero-link {
    width: 200px;
  }
  
  .section-title {
    font-size: 2rem;
    margin-bottom: 40px;
  }
  
  .products,
  .scenes,
  .collections,
  .brand-story {
    padding: 80px 0;
  }
  
  .product-grid,
  .scene-grid,
  .collection-grid {
    gap: 24px;
  }
  
  .brand-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .brand-text {
    max-width: 100%;
    order: 2;
  }
  
  .brand-image {
    order: 1;
  }
}

@media (max-width: 480px) {
  .hero {
    height: 400px;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .section-title {
    font-size: 1.75rem;
  }
  
  .product-grid,
  .scene-grid,
  .collection-grid {
    grid-template-columns: 1fr;
  }
  
  .product-image {
    height: 250px;
  }
  
  .scene-image-container {
    height: 200px;
  }
}

/* 深色模式支持 */
@media (prefers-color-scheme: dark) {
  .products,
  .collections {
    background: #1d1d1f;
  }
  
  .section-title {
    color: #f5f5f7;
  }
  
  .product-card,
  .scene-card,
  .collection-card,
  .brand-story {
    background: #2c2c2e;
  }
  
  .product-name,
  .scene-content h3,
  .collection-title,
  .brand-title {
    color: #f5f5f7;
  }
  
  .product-price,
  .scene-content p,
  .collection-description,
  .brand-description {
    color: #a1a1a6;
  }
  
  .quick-add {
    background: #3a3a3c;
    color: #f5f5f7;
  }
  
  .quick-add:hover {
    background: #48484a;
  }
}
</style>