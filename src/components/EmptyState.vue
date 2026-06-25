<template>
  <div class="empty-state" :class="{ 'empty-state-compact': compact }">
    <div class="empty-state-icon">
      <svg v-if="type === 'cart'" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
        <path d="M25 30h30l-3 25H28l-3-25z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M32 30v-6M48 30v-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="32" cy="48" r="3" fill="currentColor"/>
        <circle cx="48" cy="48" r="3" fill="currentColor"/>
      </svg>
      <svg v-else-if="type === 'search'" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="34" cy="34" r="12" stroke="currentColor" stroke-width="2"/>
        <path d="M42 42l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M28 28l4 4M40 28l4 4M28 40l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
      </svg>
      <svg v-else-if="type === 'orders'" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
        <rect x="24" y="24" width="32" height="32" rx="4" stroke="currentColor" stroke-width="2"/>
        <path d="M32 36h16M32 44h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <circle cx="56" cy="56" r="12" fill="var(--bg-secondary)" stroke="currentColor" stroke-width="2"/>
        <path d="M52 56h8M56 52v8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <svg v-else-if="type === 'wishlist'" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
        <path d="M40 60l-16-16c-6-6-6-16 0-22 6-6 16-6 22 0 6-6 16-6 22 0 6 6 6 16 0 22L40 60z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M40 50l4 4 8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg v-else viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="36" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/>
        <rect x="28" y="28" width="24" height="24" rx="4" stroke="currentColor" stroke-width="2"/>
        <path d="M28 36h24M36 28v24" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      </svg>
    </div>
    
    <h3 class="empty-state-title">{{ title }}</h3>
    <p class="empty-state-description">{{ description }}</p>
    
    <div v-if="$slots.default" class="empty-state-actions">
      <slot></slot>
    </div>
    
    <div v-else-if="showDefaultActions" class="empty-state-actions">
      <router-link v-if="primaryAction" :to="primaryAction.path" class="btn-primary">
        {{ primaryAction.label }}
      </router-link>
      <router-link v-if="secondaryAction" :to="secondaryAction.path" class="btn-secondary">
        {{ secondaryAction.label }}
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmptyState',
  props: {
    type: {
      type: String,
      default: 'default',
      validator: (value) => ['default', 'cart', 'search', 'orders', 'wishlist'].includes(value)
    },
    title: {
      type: String,
      default: 'No Data'
    },
    description: {
      type: String,
      default: 'There is nothing here yet.'
    },
    compact: {
      type: Boolean,
      default: false
    },
    showDefaultActions: {
      type: Boolean,
      default: false
    },
    primaryAction: {
      type: Object,
      default: null
    },
    secondaryAction: {
      type: Object,
      default: null
    }
  }
}
</script>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 20px;
  animation: fadeIn 0.4s ease-out;
}

.empty-state-compact {
  padding: 40px 20px;
}

.empty-state-icon {
  width: 100px;
  height: 100px;
  margin-bottom: 24px;
  color: var(--color-gray-400);
  animation: float 3s ease-in-out infinite;
}

.empty-state-icon svg {
  width: 100%;
  height: 100%;
}

.empty-state-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px;
  letter-spacing: -0.01em;
}

.empty-state-description {
  font-size: 1rem;
  color: var(--text-secondary);
  margin: 0 0 32px;
  max-width: 360px;
  line-height: 1.5;
}

.empty-state-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border-radius: var(--radius-md);
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  transition: all var(--transition-normal);
}

.btn-primary {
  background: var(--color-primary);
  color: white;
  border: none;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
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

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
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
    transform: translateY(-8px);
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
}

/* Responsive */
@media (max-width: 640px) {
  .empty-state {
    padding: 40px 20px;
  }
  
  .empty-state-icon {
    width: 80px;
    height: 80px;
    margin-bottom: 20px;
  }
  
  .empty-state-title {
    font-size: 1.25rem;
  }
  
  .empty-state-description {
    font-size: 0.9375rem;
  }
  
  .empty-state-actions {
    flex-direction: column;
    width: 100%;
    max-width: 280px;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 100%;
  }
}
</style>
