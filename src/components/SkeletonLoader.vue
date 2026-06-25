<template>
  <div class="skeleton-wrapper" :class="[`skeleton-${variant}`, { 'skeleton-animated': animated }]">
    <!-- Product Card Skeleton -->
    <template v-if="variant === 'product-card'">
      <div class="skeleton-image"></div>
      <div class="skeleton-content">
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-price"></div>
        <div class="skeleton-line skeleton-button"></div>
      </div>
    </template>
    
    <!-- Product Detail Skeleton -->
    <template v-else-if="variant === 'product-detail'">
      <div class="skeleton-gallery">
        <div class="skeleton-main-image"></div>
        <div class="skeleton-thumbnails">
          <div class="skeleton-thumbnail"></div>
          <div class="skeleton-thumbnail"></div>
          <div class="skeleton-thumbnail"></div>
        </div>
      </div>
      <div class="skeleton-info">
        <div class="skeleton-line skeleton-title-lg"></div>
        <div class="skeleton-line skeleton-price-lg"></div>
        <div class="skeleton-line skeleton-description"></div>
        <div class="skeleton-line skeleton-description-sm"></div>
        <div class="skeleton-actions">
          <div class="skeleton-button-lg"></div>
          <div class="skeleton-button-secondary"></div>
        </div>
      </div>
    </template>
    
    <!-- Cart Item Skeleton -->
    <template v-else-if="variant === 'cart-item'">
      <div class="skeleton-cart-item">
        <div class="skeleton-checkbox"></div>
        <div class="skeleton-cart-image"></div>
        <div class="skeleton-cart-info">
          <div class="skeleton-line skeleton-title"></div>
          <div class="skeleton-line skeleton-spec"></div>
        </div>
        <div class="skeleton-cart-price"></div>
        <div class="skeleton-quantity"></div>
        <div class="skeleton-cart-total"></div>
        <div class="skeleton-remove"></div>
      </div>
    </template>
    
    <!-- Order Card Skeleton -->
    <template v-else-if="variant === 'order-card'">
      <div class="skeleton-order">
        <div class="skeleton-order-header">
          <div class="skeleton-line skeleton-order-id"></div>
          <div class="skeleton-line skeleton-order-status"></div>
        </div>
        <div class="skeleton-order-items">
          <div class="skeleton-order-item"></div>
          <div class="skeleton-order-item"></div>
        </div>
        <div class="skeleton-order-footer">
          <div class="skeleton-line skeleton-order-total"></div>
        </div>
      </div>
    </template>
    
    <!-- Profile Skeleton -->
    <template v-else-if="variant === 'profile'">
      <div class="skeleton-profile">
        <div class="skeleton-avatar"></div>
        <div class="skeleton-profile-info">
          <div class="skeleton-line skeleton-name"></div>
          <div class="skeleton-line skeleton-email"></div>
        </div>
      </div>
      <div class="skeleton-form">
        <div class="skeleton-form-group"></div>
        <div class="skeleton-form-group"></div>
        <div class="skeleton-form-group"></div>
      </div>
    </template>
    
    <!-- Default / Generic Skeleton -->
    <template v-else>
      <div class="skeleton-line" :style="{ width: width }"></div>
    </template>
  </div>
</template>

<script>
export default {
  name: 'SkeletonLoader',
  props: {
    variant: {
      type: String,
      default: 'default',
      validator: (value) => [
        'default',
        'product-card',
        'product-detail',
        'cart-item',
        'order-card',
        'profile'
      ].includes(value)
    },
    animated: {
      type: Boolean,
      default: true
    },
    width: {
      type: String,
      default: '100%'
    }
  }
}
</script>

<style scoped>
.skeleton-wrapper {
  --skeleton-base: var(--color-gray-300);
  --skeleton-highlight: var(--color-gray-200);
}

@media (prefers-color-scheme: dark) {
  .skeleton-wrapper {
    --skeleton-base: var(--color-gray-700);
    --skeleton-highlight: var(--color-gray-600);
  }
}

.skeleton-line,
.skeleton-image,
.skeleton-button,
.skeleton-button-lg,
.skeleton-button-secondary,
.skeleton-thumbnail,
.skeleton-cart-image,
.skeleton-avatar,
.skeleton-order-item {
  background: linear-gradient(
    90deg,
    var(--skeleton-base) 0%,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );
  background-size: 200% 100%;
  border-radius: var(--radius-sm);
}

.skeleton-animated .skeleton-line,
.skeleton-animated .skeleton-image,
.skeleton-animated .skeleton-button,
.skeleton-animated .skeleton-button-lg,
.skeleton-animated .skeleton-button-secondary,
.skeleton-animated .skeleton-thumbnail,
.skeleton-animated .skeleton-cart-image,
.skeleton-animated .skeleton-avatar,
.skeleton-animated .skeleton-order-item {
  animation: skeleton-shimmer 1.5s ease-in-out infinite;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Product Card Skeleton */
.skeleton-product-card {
  background: var(--color-gray-100);
  border-radius: var(--radius-lg);
  overflow: hidden;
  padding: 16px;
}

.skeleton-product-card .skeleton-image {
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  margin-bottom: 16px;
}

.skeleton-product-card .skeleton-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-product-card .skeleton-line {
  height: 16px;
}

.skeleton-product-card .skeleton-title {
  width: 80%;
}

.skeleton-product-card .skeleton-price {
  width: 40%;
  height: 20px;
}

.skeleton-product-card .skeleton-button {
  height: 36px;
  width: 100%;
  margin-top: 8px;
}

/* Product Detail Skeleton */
.skeleton-product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.skeleton-product-detail .skeleton-gallery {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skeleton-product-detail .skeleton-main-image {
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-lg);
}

.skeleton-product-detail .skeleton-thumbnails {
  display: flex;
  gap: 12px;
}

.skeleton-product-detail .skeleton-thumbnail {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-md);
}

.skeleton-product-detail .skeleton-info {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.skeleton-product-detail .skeleton-line {
  height: 14px;
}

.skeleton-product-detail .skeleton-title-lg {
  height: 32px;
  width: 90%;
}

.skeleton-product-detail .skeleton-price-lg {
  height: 28px;
  width: 30%;
}

.skeleton-product-detail .skeleton-description {
  height: 14px;
  width: 100%;
}

.skeleton-product-detail .skeleton-description-sm {
  height: 14px;
  width: 80%;
}

.skeleton-product-detail .skeleton-actions {
  display: flex;
  gap: 16px;
  margin-top: 16px;
}

.skeleton-product-detail .skeleton-button-lg {
  flex: 1;
  height: 48px;
  border-radius: var(--radius-md);
}

.skeleton-product-detail .skeleton-button-secondary {
  width: 120px;
  height: 48px;
  border-radius: var(--radius-md);
}

/* Cart Item Skeleton */
.skeleton-cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid var(--border-color);
}

.skeleton-cart-item .skeleton-checkbox {
  width: 20px;
  height: 20px;
  border-radius: var(--radius-sm);
  background: var(--skeleton-base);
}

.skeleton-cart-item .skeleton-cart-image {
  width: 100px;
  height: 100px;
  border-radius: var(--radius-md);
}

.skeleton-cart-item .skeleton-cart-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton-cart-item .skeleton-line {
  height: 14px;
}

.skeleton-cart-item .skeleton-title {
  width: 70%;
}

.skeleton-cart-item .skeleton-spec {
  width: 40%;
}

.skeleton-cart-item .skeleton-cart-price {
  width: 60px;
  height: 16px;
  background: var(--skeleton-base);
  border-radius: var(--radius-sm);
}

.skeleton-cart-item .skeleton-quantity {
  width: 100px;
  height: 36px;
  background: var(--skeleton-base);
  border-radius: var(--radius-md);
}

.skeleton-cart-item .skeleton-cart-total {
  width: 80px;
  height: 18px;
  background: var(--skeleton-base);
  border-radius: var(--radius-sm);
}

.skeleton-cart-item .skeleton-remove {
  width: 24px;
  height: 24px;
  background: var(--skeleton-base);
  border-radius: var(--radius-sm);
}

/* Order Card Skeleton */
.skeleton-order {
  background: var(--color-gray-100);
  border-radius: var(--radius-lg);
  padding: 24px;
}

.skeleton-order .skeleton-order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.skeleton-order .skeleton-line {
  height: 14px;
}

.skeleton-order .skeleton-order-id {
  width: 150px;
}

.skeleton-order .skeleton-order-status {
  width: 80px;
  height: 24px;
  border-radius: var(--radius-full);
}

.skeleton-order .skeleton-order-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.skeleton-order .skeleton-order-item {
  height: 60px;
  border-radius: var(--radius-md);
}

.skeleton-order .skeleton-order-footer {
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.skeleton-order .skeleton-order-total {
  width: 100px;
  margin-left: auto;
}

/* Profile Skeleton */
.skeleton-profile {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
}

.skeleton-profile .skeleton-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
}

.skeleton-profile .skeleton-profile-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.skeleton-profile .skeleton-line {
  height: 16px;
}

.skeleton-profile .skeleton-name {
  width: 150px;
}

.skeleton-profile .skeleton-email {
  width: 200px;
}

.skeleton-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.skeleton-form .skeleton-form-group {
  height: 60px;
  border-radius: var(--radius-md);
}

/* Responsive */
@media (max-width: 768px) {
  .skeleton-product-detail {
    grid-template-columns: 1fr;
  }
  
  .skeleton-cart-item {
    flex-wrap: wrap;
  }
  
  .skeleton-cart-item .skeleton-cart-image {
    width: 80px;
    height: 80px;
  }
}
</style>
