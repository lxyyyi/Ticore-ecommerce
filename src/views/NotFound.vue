<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <div class="not-found-icon">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="40" r="36" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
          <text x="40" y="48" text-anchor="middle" font-size="24" font-weight="600" fill="currentColor">404</text>
        </svg>
      </div>
      
      <h1 class="not-found-title">Page Not Found</h1>
      <p class="not-found-desc">
        The page you're looking for doesn't exist or has been moved.
      </p>
      
      <div class="not-found-actions">
        <router-link to="/" class="btn-primary">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
          Back to Home
        </router-link>
        <router-link to="/catalog" class="btn-secondary">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/>
          </svg>
          Browse Catalog
        </router-link>
      </div>
      
      <div class="not-found-suggestions">
        <h3>You might be looking for:</h3>
        <div class="suggestion-links">
          <router-link to="/about" class="suggestion-link">About Us</router-link>
          <router-link to="/contact" class="suggestion-link">Contact Us</router-link>
          <router-link to="/account/orders" class="suggestion-link">My Orders</router-link>
        </div>
      </div>
    </div>
    
    <div class="not-found-decoration">
      <div class="decoration-circle circle-1"></div>
      <div class="decoration-circle circle-2"></div>
      <div class="decoration-circle circle-3"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound'
}
</script>

<style scoped>
.not-found-page {
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  position: relative;
  overflow: hidden;
}

.not-found-content {
  text-align: center;
  position: relative;
  z-index: 2;
  animation: fadeInUp 0.8s ease-out;
}

.not-found-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 32px;
  color: var(--color-primary, #0071e3);
  animation: float 3s ease-in-out infinite;
}

.not-found-icon svg {
  width: 100%;
  height: 100%;
}

.not-found-title {
  font-size: 2.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 16px;
  letter-spacing: -0.02em;
}

.not-found-desc {
  font-size: 1.125rem;
  color: var(--text-secondary);
  margin: 0 0 40px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.not-found-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 60px;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-primary {
  background: var(--color-primary);
  color: white;
  border: none;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 113, 227, 0.3);
}

.btn-secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.btn-secondary:hover {
  background: var(--bg-tertiary);
  transform: translateY(-2px);
}

.not-found-suggestions {
  padding-top: 40px;
  border-top: 1px solid var(--border-color);
}

.not-found-suggestions h3 {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin: 0 0 20px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.suggestion-links {
  display: flex;
  gap: 24px;
  justify-content: center;
  flex-wrap: wrap;
}

.suggestion-link {
  color: var(--color-primary);
  text-decoration: none;
  font-size: 0.9375rem;
  transition: all 0.3s ease;
}

.suggestion-link:hover {
  color: var(--color-primary-hover);
  text-decoration: underline;
}

/* Decoration circles */
.not-found-decoration {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: var(--color-primary);
  opacity: 0.03;
}

.circle-1 {
  width: 400px;
  height: 400px;
  top: -100px;
  right: -100px;
  animation: pulse 4s ease-in-out infinite;
}

.circle-2 {
  width: 300px;
  height: 300px;
  bottom: -50px;
  left: -50px;
  animation: pulse 4s ease-in-out infinite 1s;
}

.circle-3 {
  width: 200px;
  height: 200px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse 4s ease-in-out infinite 2s;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.03;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.05;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .btn-secondary {
    background: var(--bg-tertiary);
    border-color: var(--border-color-dark);
  }
  
  .btn-secondary:hover {
    background: var(--bg-hover);
  }
  
  .not-found-suggestions {
    border-color: var(--border-color-dark);
  }
}

/* Responsive */
@media (max-width: 640px) {
  .not-found-page {
    padding: 40px 20px;
  }
  
  .not-found-icon {
    width: 100px;
    height: 100px;
  }
  
  .not-found-title {
    font-size: 2rem;
  }
  
  .not-found-desc {
    font-size: 1rem;
  }
  
  .not-found-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 100%;
    max-width: 280px;
    justify-content: center;
  }
  
  .suggestion-links {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
