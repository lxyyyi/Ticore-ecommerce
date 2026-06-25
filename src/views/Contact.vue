<template>
  <div class="contact">
    <div class="container">
      <h1 class="page-title">Contact Us</h1>
      
      <div class="contact-content">
        <div class="contact-info">
          <h2>Get in Touch</h2>
          <p class="contact-description">
            We'd love to hear from you. Whether you have a question about our products, 
            need assistance with an order, or just want to share your feedback, 
            our team is here to help.
          </p>
          
          <div class="info-section">
            <h3>Customer Service</h3>
            <div class="info-item">
              <span class="info-label">Email:</span>
              <a href="mailto:support@ticore.com">support@ticore.com</a>
            </div>
            <div class="info-item">
              <span class="info-label">Phone:</span>
              <a href="tel:+6561234567">+65 6123 4567</a>
            </div>
            <div class="info-item">
              <span class="info-label">Hours:</span>
              <span>Mon - Fri: 9:00 AM - 6:00 PM SGT</span>
            </div>
          </div>
          
          <div class="info-section">
            <h3>Visit Our Showroom</h3>
            <div class="info-item">
              <span class="info-label">Address:</span>
              <span>123 Orchard Road, #05-01<br>Singapore 238888</span>
            </div>
            <div class="info-item">
              <span class="info-label">Showroom Hours:</span>
              <span>Mon - Sat: 10:00 AM - 8:00 PM SGT<br>Sun: 11:00 AM - 6:00 PM SGT</span>
            </div>
          </div>
          
          <div class="info-section">
            <h3>Connect With Us</h3>
            <div class="social-links">
              <a href="#" class="social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" class="social-link" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        <div class="contact-form-section">
          <h2>Send Us a Message</h2>
          <form class="contact-form" @submit.prevent="submitForm">
            <div class="form-group">
              <label for="name">Full Name *</label>
              <input 
                type="text" 
                id="name" 
                v-model="form.name" 
                required
                placeholder="Enter your full name"
              >
            </div>
            
            <div class="form-group">
              <label for="email">Email Address *</label>
              <input 
                type="email" 
                id="email" 
                v-model="form.email" 
                required
                placeholder="Enter your email address"
              >
            </div>
            
            <div class="form-group">
              <label for="phone">Phone Number</label>
              <input 
                type="tel" 
                id="phone" 
                v-model="form.phone"
                placeholder="Enter your phone number"
              >
            </div>
            
            <div class="form-group">
              <label for="subject">Subject *</label>
              <select id="subject" v-model="form.subject" required>
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="order">Order Status</option>
                <option value="product">Product Information</option>
                <option value="return">Returns & Exchanges</option>
                <option value="feedback">Feedback</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="message">Message *</label>
              <textarea 
                id="message" 
                v-model="form.message" 
                rows="5" 
                required
                placeholder="How can we help you?"
              ></textarea>
            </div>
            
            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              {{ isSubmitting ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
          
          <div v-if="submitSuccess" class="success-message">
            Thank you for your message! We'll get back to you within 24 hours.
          </div>
          
          <div v-if="submitError" class="error-message">
            {{ submitError }}
          </div>
        </div>
      </div>
      
      <div class="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div class="faq-grid">
          <div class="faq-item">
            <h3>How long does shipping take?</h3>
            <p>Orders within Singapore are delivered within 2-3 business days. International orders typically take 7-14 business days depending on the destination.</p>
          </div>
          <div class="faq-item">
            <h3>What is your return policy?</h3>
            <p>We offer a 30-day return policy for unused items in their original packaging. Please contact our customer service team to initiate a return.</p>
          </div>
          <div class="faq-item">
            <h3>Do you offer international shipping?</h3>
            <p>Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location.</p>
          </div>
          <div class="faq-item">
            <h3>Are your products dishwasher safe?</h3>
            <p>Yes, all Ticore products are dishwasher safe. However, we recommend hand washing the exterior to maintain the finish.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      form: {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      },
      isSubmitting: false,
      submitSuccess: false,
      submitError: null
    }
  },
  methods: {
    async submitForm() {
      this.isSubmitting = true
      this.submitSuccess = false
      this.submitError = null
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Reset form
        this.form = {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        }
        
        this.submitSuccess = true
      } catch (error) {
        this.submitError = 'Failed to send message. Please try again later.'
      } finally {
        this.isSubmitting = false
      }
    }
  }
}
</script>

<style scoped>
.contact {
  padding: 80px 0;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 60px;
  color: #333;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  margin-bottom: 80px;
}

.contact-info h2,
.contact-form-section h2 {
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: #333;
}

.contact-description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 40px;
}

.info-section {
  margin-bottom: 40px;
}

.info-section h3 {
  font-size: 1.2rem;
  margin-bottom: 15px;
  color: #333;
}

.info-item {
  display: flex;
  margin-bottom: 10px;
  color: #666;
}

.info-label {
  font-weight: 500;
  min-width: 80px;
  color: #333;
}

.info-item a {
  color: #666;
  text-decoration: none;
  transition: color 0.3s;
}

.info-item a:hover {
  color: #333;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-link {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #333;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.social-link:hover {
  background: #555;
}

.social-link svg {
  width: 20px;
  height: 20px;
}

.contact-form-section {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #333;
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  padding: 15px 30px;
  background: #333;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.submit-btn:hover:not(:disabled) {
  background: #555;
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.success-message {
  margin-top: 20px;
  padding: 15px;
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 4px;
  color: #52c41a;
}

.error-message {
  margin-top: 20px;
  padding: 15px;
  background: #fff2f0;
  border: 1px solid #ffccc7;
  border-radius: 4px;
  color: #ff4d4f;
}

.faq-section {
  margin-top: 80px;
}

.faq-section h2 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 40px;
  color: #333;
}

.faq-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
}

.faq-item {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.faq-item h3 {
  font-size: 1.1rem;
  margin-bottom: 15px;
  color: #333;
}

.faq-item p {
  color: #666;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .contact-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .faq-grid {
    grid-template-columns: 1fr;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .contact-form-section {
    padding: 30px 20px;
  }
}
</style>