<template>
  <div class="about">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="hero-bg"></div>
      <div class="container">
        <div class="hero-content scroll-animate">
          <span class="hero-badge">✨ Colorful Tumblers for Every Moment</span>
          <h1 class="hero-title">Our Story</h1>
          <p class="hero-subtitle">Crafted with love, designed for you</p>
        </div>
      </div>
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
      <div class="hero-blob hero-blob-3"></div>
    </section>

    <!-- Brand Story Section -->
    <section class="brand-story">
      <div class="container">
        <div class="story-grid">
          <div class="story-image scroll-animate">
            <div class="story-image-wrap">
              <img src="/images/products/product-5.jpg" alt="TICORE tumbler with original print design" loading="lazy">
              <div class="story-image-tag">
                <span class="tag-dot"></span>
                Original Prints
              </div>
            </div>
          </div>
          <div class="story-text scroll-animate">
            <span class="section-tag">Our Brand Story</span>
            <h2>Bringing joy to everyday hydration</h2>
            <p>
              TICORE was born from a simple belief: that the little moments in life deserve a splash of color. Founded by a team of passionate designers, we create tumblers and drinkware that blend function with personality — so every sip feels like a tiny celebration.
            </p>
            <p>
              Our design philosophy centers on <strong>original printed patterns</strong> you won't find anywhere else. From dreamy florals to bold graphic prints, each piece tells a story as unique as the person holding it. We obsess over every detail — from the curvature of the cup to the vibrancy of the print — because beauty lives in the details.
            </p>
            <p>
              Crafted with premium <strong>316 food-grade stainless steel</strong>, our tumblers are built to last. Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12, making them the perfect companion for your desk, your commute, or your next adventure.
            </p>
            <div class="story-stats">
              <div class="stat-item">
                <span class="stat-number">316</span>
                <span class="stat-label">Stainless Steel</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-number">24H</span>
                <span class="stat-label">Cold Retention</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-number">100%</span>
                <span class="stat-label">Original Prints</span>
              </div>
            </div>
            <router-link to="/catalog" class="btn btn-primary btn-lg">Explore Our Collection</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <div class="section-header scroll-animate">
          <span class="section-tag">What We Stand For</span>
          <h2 class="section-title">Our Core Values</h2>
          <p class="section-subtitle">Every tumbler we make is a reflection of what we care about</p>
        </div>
        <div class="values-grid">
          <div class="value-card scroll-animate" data-delay="0">
            <div class="value-icon value-icon--amber">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
            </div>
            <h3>Design</h3>
            <p>Bold, original printed patterns that express your unique personality. No generic designs — every print is crafted by our in-house artists.</p>
          </div>
          <div class="value-card scroll-animate" data-delay="0.1">
            <div class="value-icon value-icon--mint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>
            <h3>Quality</h3>
            <p>Made from premium 316 food-grade stainless steel — the gold standard for safe, durable drinkware that stands the test of time.</p>
          </div>
          <div class="value-card scroll-animate" data-delay="0.2">
            <div class="value-icon value-icon--blush">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <h3>Sustainability</h3>
            <p>Durable, long-lasting products that replace single-use plastics. Drink once, reuse forever — better for you, better for the planet.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="mission-section">
      <div class="mission-bg"></div>
      <div class="container">
        <div class="mission-content scroll-animate">
          <span class="section-tag section-tag--light">Our Mission</span>
          <h2>Making hydration fun &amp; stylish</h2>
          <p>
            We believe hydration doesn't have to be boring. TICORE is on a mission to transform the way you experience every sip — combining vibrant design, thoughtful engineering, and uncompromising quality into tumblers that are as individual as you are.
          </p>
          <p>
            Whether you're heading to the office, the beach, or your favorite café, TICORE is there with a cup that matches your mood, your outfit, and your moment. Life's too short for plain drinkware.
          </p>
          <router-link to="/catalog" class="btn btn-primary btn-lg mission-btn">Shop the Collection</router-link>
        </div>
      </div>
    </section>

    <!-- Featured Collections Section -->
    <section class="collections-section">
      <div class="container">
        <div class="section-header scroll-animate">
          <span class="section-tag">Featured Collections</span>
          <h2 class="section-title">Explore Our Series</h2>
          <p class="section-subtitle">Hand-picked favorites across our most loved series</p>
        </div>
        <div class="collections-grid">
          <router-link
            v-for="(collection, i) in featuredCollections"
            :key="collection.title"
            :to="collection.link"
            class="collection-card scroll-animate"
            :data-delay="i * 0.1"
          >
            <div class="collection-image">
              <img :src="collection.image" :alt="collection.title" loading="lazy">
              <div class="collection-overlay">
                <span class="collection-tag" :style="{ background: collection.tagBg }">{{ collection.tag }}</span>
              </div>
            </div>
            <div class="collection-info">
              <h3>{{ collection.title }}</h3>
              <p>{{ collection.description }}</p>
              <span class="collection-link">Shop Now →</span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter-section">
      <div class="container">
        <div class="newsletter-card scroll-animate">
          <div class="newsletter-content">
            <span class="section-tag">Join Our Community</span>
            <h2>Get 10% Off Your First Order</h2>
            <p>Be the first to know about new arrivals, exclusive drops, and community-only offers. Plus, join thousands of TICORE fans sharing their #TicoreDaily moments.</p>
          </div>
          <form class="newsletter-form" @submit.prevent="subscribe">
            <input
              type="email"
              v-model="email"
              placeholder="Enter your email address"
              class="newsletter-input"
              required
            >
            <button type="submit" class="btn btn-primary btn-lg newsletter-btn">Subscribe</button>
          </form>
          <p class="newsletter-note">By subscribing, you agree to receive marketing emails. No spam, unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { getProductImage } from '../utils/productImages';

export default {
  name: 'About',
  data() {
    return {
      email: '',
      observer: null,
      featuredCollections: [
        {
          title: 'Hot Girl Series',
          description: 'Bold, vibrant designs for the fearless you',
          image: '/images/products/product-3.jpg',
          link: '/catalog?series=sweet-cool',
          tag: 'Trending',
          tagBg: 'linear-gradient(135deg, #FFE8EE 0%, #FFB3C1 100%)'
        },
        {
          title: 'Summer Cool',
          description: 'Refreshing stripes and fruit patterns for sunny days',
          image: '/images/products/product-1.jpg',
          link: '/catalog?series=summer-cool',
          tag: 'Bestseller',
          tagBg: 'linear-gradient(135deg, #FFF3E0 0%, #FFE8CC 100%)'
        },
        {
          title: 'Fantasy Theme',
          description: 'Magical designs from starry nights to desert adventures',
          image: '/images/products/product-12.jpg',
          link: '/catalog?series=fantasy-theme',
          tag: 'New',
          tagBg: 'linear-gradient(135deg, #E8F0FE 0%, #B3D4FC 100%)'
        }
      ]
    }
  },
  created() {
    this.featuredCollections = this.featuredCollections.map(c => ({ ...c, image: getProductImage(c.image) }))
  },
  mounted() {
    this.initScrollAnimation()
  },
  beforeUnmount() {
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
            const delay = entry.target.dataset.delay || 0
            setTimeout(() => {
              entry.target.classList.add('animate-in')
            }, delay * 1000)
          }
        })
      }, options)

      setTimeout(() => {
        document.querySelectorAll('.scroll-animate').forEach(el => {
          this.observer.observe(el)
        })
      }, 100)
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
.about {
  min-height: 100vh;
  background: var(--color-bg);
}

/* ===== HERO ===== */
.about-hero {
  position: relative;
  padding: var(--space-5xl) 0 var(--space-4xl);
  overflow: hidden;
  text-align: center;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--color-cream) 0%, var(--color-blush) 100%);
  z-index: 0;
}

.hero-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  z-index: 0;
}

.hero-blob-1 {
  width: 320px;
  height: 320px;
  background: var(--color-primary);
  top: -80px;
  right: -60px;
  opacity: 0.25;
}

.hero-blob-2 {
  width: 260px;
  height: 260px;
  background: var(--color-mint-deep);
  bottom: -60px;
  left: -40px;
  opacity: 0.3;
}

.hero-blob-3 {
  width: 200px;
  height: 200px;
  background: var(--color-baby-blue-deep);
  top: 40%;
  right: 15%;
  opacity: 0.2;
}

.about-hero .container {
  position: relative;
  z-index: 1;
}

.hero-content {
  max-width: 720px;
  margin: 0 auto;
}

.hero-badge {
  display: inline-block;
  padding: var(--space-xs) var(--space-lg);
  background: white;
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--space-lg);
}

.hero-title {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: var(--weight-extrabold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-md);
  letter-spacing: -0.03em;
  line-height: var(--line-height-tight);
}

.hero-subtitle {
  font-family: var(--font-body);
  font-size: clamp(1.1rem, 2.5vw, 1.6rem);
  font-weight: var(--weight-light);
  color: var(--color-text-secondary);
  margin: 0;
  line-height: var(--line-height-normal);
}

/* ===== SHARED SECTION ELEMENTS ===== */
.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto var(--space-3xl);
}

.section-tag {
  display: inline-block;
  padding: var(--space-xs) var(--space-md);
  background: var(--color-primary-50);
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-semibold);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: var(--space-md);
}

.section-tag--light {
  background: rgba(255, 255, 255, 0.25);
  color: white;
}

.section-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
  letter-spacing: -0.02em;
}

.section-subtitle {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin: 0;
}

/* ===== BRAND STORY ===== */
.brand-story {
  padding: var(--space-4xl) 0;
  background: var(--color-surface);
}

.story-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4xl);
  align-items: center;
}

.story-image {
  position: relative;
}

.story-image-wrap {
  position: relative;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.story-image-wrap img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  display: block;
}

.story-image-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-2xl);
  border: 3px solid rgba(255, 255, 255, 0.6);
  pointer-events: none;
}

.story-image-tag {
  position: absolute;
  bottom: var(--space-lg);
  left: var(--space-lg);
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-sm) var(--space-md);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
  box-shadow: var(--shadow-sm);
}

.tag-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
}

.story-text {
  padding-left: var(--space-xl);
}

.story-text .section-tag {
  margin-bottom: var(--space-md);
}

.story-text h2 {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-lg);
  line-height: var(--line-height-tight);
  letter-spacing: -0.02em;
}

.story-text p {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-md);
}

.story-text strong {
  color: var(--color-text-primary);
  font-weight: var(--weight-semibold);
}

.story-stats {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
  margin: var(--space-xl) 0;
  padding: var(--space-lg) var(--space-xl);
  background: var(--color-cream);
  border-radius: var(--radius-xl);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}

.stat-number {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--weight-bold);
  color: var(--color-primary);
  line-height: 1;
}

.stat-label {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  margin-top: var(--space-xs);
  text-align: center;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: var(--color-border);
}

/* ===== VALUES SECTION ===== */
.values-section {
  padding: var(--space-4xl) 0;
  background: var(--color-cream);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl);
}

.value-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--space-3xl) var(--space-xl);
  text-align: center;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
}

.value-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.value-icon {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--space-lg);
  transition: transform var(--transition-base);
}

.value-icon svg {
  width: 32px;
  height: 32px;
  color: white;
}

.value-icon--amber {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%);
  box-shadow: 0 8px 24px rgba(245, 166, 35, 0.35);
}

.value-icon--mint {
  background: linear-gradient(135deg, var(--color-mint-deep) 0%, #66BB6A 100%);
  box-shadow: 0 8px 24px rgba(165, 214, 167, 0.4);
}

.value-icon--blush {
  background: linear-gradient(135deg, var(--color-blush-deep) 0%, #FF8FA3 100%);
  box-shadow: 0 8px 24px rgba(255, 179, 193, 0.4);
}

.value-card:hover .value-icon {
  transform: scale(1.05);
}

.value-card h3 {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
}

.value-card p {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin: 0;
}

/* ===== MISSION SECTION ===== */
.mission-section {
  position: relative;
  padding: var(--space-5xl) 0;
  overflow: hidden;
}

.mission-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 50%, #E89A1C 100%);
  z-index: 0;
}

.mission-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 40%);
}

.mission-section .container {
  position: relative;
  z-index: 1;
}

.mission-content {
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.mission-content .section-tag {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.mission-content h2 {
  font-family: var(--font-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--weight-bold);
  color: white;
  margin-bottom: var(--space-lg);
  letter-spacing: -0.02em;
}

.mission-content p {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: rgba(255, 255, 255, 0.92);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-md);
}

.mission-btn {
  margin-top: var(--space-xl);
  background: white;
  color: var(--color-primary);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.15);
}

.mission-btn:hover {
  background: var(--color-surface);
  color: var(--color-primary-hover);
  transform: translateY(-3px);
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.2);
}

/* ===== COLLECTIONS SECTION ===== */
.collections-section {
  padding: var(--space-4xl) 0;
  background: var(--color-surface);
}

.collections-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-xl);
}

.collection-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  color: inherit;
  transition: all var(--transition-base);
  display: block;
}

.collection-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.collection-image {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 5;
}

.collection-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.collection-card:hover .collection-image img {
  transform: scale(1.06);
}

.collection-overlay {
  position: absolute;
  top: var(--space-md);
  left: var(--space-md);
}

.collection-tag {
  display: inline-block;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
}

.collection-info {
  padding: var(--space-lg);
}

.collection-info h3 {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-xs);
}

.collection-info p {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-sm);
  line-height: var(--line-height-normal);
}

.collection-link {
  display: inline-block;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-primary);
  transition: transform var(--transition-base);
}

.collection-card:hover .collection-link {
  transform: translateX(4px);
}

/* ===== NEWSLETTER ===== */
.newsletter-section {
  padding: var(--space-3xl) 0 var(--space-4xl);
}

.newsletter-card {
  background: linear-gradient(135deg, var(--color-cream) 0%, var(--color-blush) 100%);
  border-radius: var(--radius-2xl);
  padding: var(--space-4xl) var(--space-xl);
  text-align: center;
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
}

.newsletter-card::before {
  content: '';
  position: absolute;
  top: -80px;
  right: -80px;
  width: 240px;
  height: 240px;
  background: radial-gradient(circle, rgba(245, 166, 35, 0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.newsletter-content {
  position: relative;
  z-index: 1;
  max-width: 560px;
  margin: 0 auto;
}

.newsletter-content .section-tag {
  margin-bottom: var(--space-md);
}

.newsletter-content h2 {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
  letter-spacing: -0.02em;
}

.newsletter-content p {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-xl);
}

.newsletter-form {
  display: flex;
  gap: var(--space-sm);
  max-width: 480px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.newsletter-input {
  flex: 1;
  padding: var(--space-md) var(--space-lg);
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

.newsletter-btn {
  white-space: nowrap;
  box-shadow: 0 4px 16px rgba(245, 166, 35, 0.35);
}

.newsletter-note {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  margin: var(--space-md) 0 0;
  position: relative;
  z-index: 1;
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
  .story-grid {
    gap: var(--space-2xl);
  }

  .values-grid,
  .collections-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .about-hero {
    padding: var(--space-4xl) 0 var(--space-3xl);
  }

  .hero-title {
    font-size: clamp(2rem, 8vw, 3rem);
  }

  .hero-subtitle {
    font-size: var(--font-size-base);
  }

  .brand-story {
    padding: var(--space-3xl) 0;
  }

  .story-grid {
    grid-template-columns: 1fr;
    gap: var(--space-2xl);
  }

  .story-text {
    padding-left: 0;
  }

  .story-text h2 {
    font-size: var(--font-size-2xl);
  }

  .story-stats {
    gap: var(--space-md);
    padding: var(--space-md) var(--space-lg);
  }

  .stat-number {
    font-size: var(--font-size-xl);
  }

  .values-section,
  .collections-section {
    padding: var(--space-3xl) 0;
  }

  .values-grid,
  .collections-grid {
    grid-template-columns: 1fr;
    gap: var(--space-lg);
  }

  .mission-section {
    padding: var(--space-4xl) 0;
  }

  .mission-content h2 {
    font-size: var(--font-size-2xl);
  }

  .newsletter-section {
    padding: var(--space-2xl) 0 var(--space-3xl);
  }

  .newsletter-card {
    padding: var(--space-2xl) var(--space-lg);
  }

  .newsletter-content h2 {
    font-size: var(--font-size-2xl);
  }

  .newsletter-form {
    flex-direction: column;
  }

  .newsletter-input {
    width: 100%;
  }

  .newsletter-btn {
    width: 100%;
  }

  .section-title {
    font-size: var(--font-size-3xl);
  }
}

@media (max-width: 480px) {
  .hero-badge {
    font-size: var(--font-size-xs);
    padding: var(--space-xs) var(--space-md);
  }

  .section-title {
    font-size: var(--font-size-2xl);
  }

  .value-card {
    padding: var(--space-2xl) var(--space-lg);
  }

  .story-stats {
    flex-direction: column;
    gap: var(--space-md);
  }

  .stat-divider {
    width: 40px;
    height: 1px;
  }
}
</style>
