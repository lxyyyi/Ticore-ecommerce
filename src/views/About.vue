<template>
  <div class="about">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title fade-in">Our Story</h1>
          <p class="hero-subtitle fade-in">Crafting elegance, one piece at a time</p>
        </div>
      </div>
    </section>

    <!-- About Content -->
    <section class="about-content">
      <div class="container">
        <div class="about-grid">
          <div class="about-text slide-in-left">
            <h2>Designed with passion</h2>
            <p>At TICORE, we believe that everyday objects should be both functional and beautiful. Our drinkware is crafted with the finest materials and attention to detail, ensuring that each piece not only serves its purpose but also adds elegance to your daily routine.</p>
            <p>Founded in Singapore, TICORE has quickly become a beloved brand for those who appreciate quality craftsmanship and timeless design. Each product tells a story of dedication and artistry.</p>
          </div>
          <div class="about-image slide-in-right">
            <img src="https://picsum.photos/600/400?random=about1" alt="Our Story" loading="lazy">
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <h2 class="section-title fade-in">Our Values</h2>
        <div class="values-grid">
          <div class="value-card bounce-in" :style="{ animationDelay: '0.1s' }">
            <div class="value-icon">
              <svg viewBox="0 0 24 24" width="40" height="40">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3>Quality</h3>
            <p>We use only the finest materials to ensure every product meets our high standards.</p>
          </div>
          <div class="value-card bounce-in" :style="{ animationDelay: '0.2s' }">
            <div class="value-icon">
              <svg viewBox="0 0 24 24" width="40" height="40">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3>Design</h3>
            <p>Every piece is thoughtfully designed to blend functionality with aesthetic appeal.</p>
          </div>
          <div class="value-card bounce-in" :style="{ animationDelay: '0.3s' }">
            <div class="value-icon">
              <svg viewBox="0 0 24 24" width="40" height="40">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
            </div>
            <h3>Sustainability</h3>
            <p>We're committed to sustainable practices that respect our planet.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section">
      <div class="container">
        <h2 class="section-title fade-in">Meet Our Team</h2>
        <div class="team-grid">
          <div class="team-card hover-lift">
            <div class="team-image">
              <img src="https://picsum.photos/200/200?random=team1" alt="Team Member" loading="lazy">
            </div>
            <h3>Jane Chen</h3>
            <p>Founder & Creative Director</p>
          </div>
          <div class="team-card hover-lift">
            <div class="team-image">
              <img src="https://picsum.photos/200/200?random=team2" alt="Team Member" loading="lazy">
            </div>
            <h3>Michael Tan</h3>
            <p>Head of Design</p>
          </div>
          <div class="team-card hover-lift">
            <div class="team-image">
              <img src="https://picsum.photos/200/200?random=team3" alt="Team Member" loading="lazy">
            </div>
            <h3>Sarah Lim</h3>
            <p>Operations Manager</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>Start your journey with TICORE</h2>
          <p>Explore our collection and discover the perfect pieces for your lifestyle.</p>
          <router-link to="/catalog" class="btn">Shop Now</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {}
  },
  mounted() {
    // Add scroll animations
    this.addScrollAnimations()
  },
  methods: {
    addScrollAnimations() {
      const animateElements = document.querySelectorAll('.slide-in-left, .slide-in-right, .bounce-in')
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateX(0) translateY(0)'
          }
        })
      }, { threshold: 0.1 })
      
      animateElements.forEach(el => observer.observe(el))
    }
  }
}
</script>

<style scoped>
.about {
  min-height: 100vh;
}

/* Hero Section */
.about-hero {
  background: linear-gradient(135deg, #0071e3 0%, #5856d6 100%);
  padding: 100px 0;
  text-align: center;
}

.hero-title {
  font-size: 3.5rem;
  color: white;
  margin-bottom: 16px;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.8);
}

/* About Content */
.about-content {
  padding: 80px 0;
  background: white;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.about-text h2 {
  font-size: 2.5rem;
  margin-bottom: 24px;
  color: #1d1d1f;
}

.about-text p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #6e6e73;
  margin-bottom: 16px;
}

.about-image img {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

/* Values Section */
.values-section {
  padding: 80px 0;
  background: #f5f5f7;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 60px;
  color: #1d1d1f;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.value-card {
  background: white;
  padding: 40px 30px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.value-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

.value-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #0071e3, #5856d6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.value-card h3 {
  font-size: 1.3rem;
  margin-bottom: 12px;
  color: #1d1d1f;
}

.value-card p {
  font-size: 0.95rem;
  color: #6e6e73;
  line-height: 1.6;
}

/* Team Section */
.team-section {
  padding: 80px 0;
  background: white;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.team-card {
  text-align: center;
}

.team-image {
  width: 180px;
  height: 180px;
  margin: 0 auto 20px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.team-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.team-card h3 {
  font-size: 1.2rem;
  margin-bottom: 4px;
  color: #1d1d1f;
}

.team-card p {
  font-size: 0.9rem;
  color: #6e6e73;
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, #1d1d1f 0%, #3a3a3c 100%);
  padding: 80px 0;
  text-align: center;
}

.cta-content h2 {
  font-size: 2.5rem;
  color: white;
  margin-bottom: 16px;
}

.cta-content p {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 32px;
}

.cta-content .btn {
  background: #0071e3;
  color: white;
  padding: 14px 32px;
  font-size: 1rem;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.cta-content .btn:hover {
  background: #0077ed;
  transform: translateY(-2px);
}

/* Animations */
.slide-in-left,
.slide-in-right {
  opacity: 0;
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-in-left {
  transform: translateX(-50px);
}

.slide-in-right {
  transform: translateX(50px);
}

/* Responsive */
@media (max-width: 992px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .values-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .team-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
}

@media (max-width: 768px) {
  .about-hero {
    padding: 60px 0;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .about-text h2 {
    font-size: 2rem;
  }
}
</style>