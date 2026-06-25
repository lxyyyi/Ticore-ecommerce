<template>
  <div class="catalog">
    <div class="container">
      <div class="catalog-header">
        <h1 class="page-title">
          {{ searchQuery ? `Search Results for "${searchQuery}"` : 'All Products' }}
        </h1>
      </div>
      
      <div class="catalog-body">
        <!-- 筛选侧边栏 -->
        <aside class="filter-sidebar" v-show="!searchQuery">
          <div class="sidebar-section">
            <h3 class="sidebar-title">Categories</h3>
            <ul class="filter-list">
              <li :class="{ active: !selectedCategory }" @click="selectedCategory = ''">
                <span class="filter-checkbox" :class="{ checked: !selectedCategory }"></span>
                <span>All Categories</span>
                <span class="filter-count">{{ products.length }}</span>
              </li>
              <li v-for="cat in categories" :key="cat.id" :class="{ active: selectedCategory === cat.id }" @click="selectedCategory = cat.id">
                <span class="filter-checkbox" :class="{ checked: selectedCategory === cat.id }"></span>
                <span>{{ cat.name }}</span>
                <span class="filter-count">{{ cat.count }}</span>
              </li>
            </ul>
          </div>
          
          <div class="sidebar-section">
            <h3 class="sidebar-title">Series</h3>
            <ul class="filter-list">
              <li :class="{ active: !selectedSeries }" @click="selectedSeries = ''">
                <span class="filter-checkbox" :class="{ checked: !selectedSeries }"></span>
                <span>All Series</span>
              </li>
              <li v-for="series in seriesOptions" :key="series" :class="{ active: selectedSeries === series }" @click="selectedSeries = series">
                <span class="filter-checkbox" :class="{ checked: selectedSeries === series }"></span>
                <span>{{ series.charAt(0).toUpperCase() + series.slice(1) }}</span>
              </li>
            </ul>
          </div>
          
          <div class="sidebar-section">
            <h3 class="sidebar-title">Capacity</h3>
            <ul class="filter-list">
              <li :class="{ active: !selectedCapacity }" @click="selectedCapacity = ''">
                <span class="filter-checkbox" :class="{ checked: !selectedCapacity }"></span>
                <span>All Sizes</span>
              </li>
              <li v-for="cap in capacityOptions" :key="cap" :class="{ active: selectedCapacity === cap }" @click="selectedCapacity = cap">
                <span class="filter-checkbox" :class="{ checked: selectedCapacity === cap }"></span>
                <span>{{ cap }}</span>
              </li>
            </ul>
          </div>
          
          <div class="sidebar-section">
            <h3 class="sidebar-title">Price Range</h3>
            <div class="price-range">
              <div class="price-inputs">
                <input type="number" v-model="priceMin" placeholder="Min" class="price-input">
                <span class="price-separator">-</span>
                <input type="number" v-model="priceMax" placeholder="Max" class="price-input">
              </div>
              <button class="apply-price-btn" @click="applyPriceFilter">Apply</button>
            </div>
          </div>
          
          <button class="clear-filters" @click="clearFilters">Clear All Filters</button>
        </aside>
        
        <!-- 主内容区 -->
        <main class="catalog-main">
          <!-- 排序和视图控制 -->
          <div class="toolbar">
            <div class="sort-options">
              <label class="sort-label">Sort by:</label>
              <select v-model="sortOption" @change="sortProducts" class="sort-select">
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
            <div class="view-toggle">
              <button class="view-btn grid-view" :class="{ active: viewMode === 'grid' }" @click="viewMode = 'grid'" aria-label="Grid view">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path d="M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z"/>
                </svg>
              </button>
              <button class="view-btn list-view" :class="{ active: viewMode === 'list' }" @click="viewMode = 'list'" aria-label="List view">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
                </svg>
              </button>
            </div>
            <div class="result-count">
              {{ displayProducts.length }} products found
            </div>
          </div>
          
          <!-- 商品网格 -->
          <div :class="['product-grid', viewMode]" v-if="displayProducts.length > 0">
            <div class="product-card" v-for="(product, index) in displayProducts" :key="product.id" :data-index="index">
              <div class="product-image-container">
                <router-link :to="`/product/${product.id}`">
                  <img :src="product.image" :alt="product.name" class="product-image" loading="lazy">
                </router-link>
                <div class="product-badges">
                  <span class="badge new" v-if="product.isNew">New</span>
                  <span class="badge sale" v-if="product.isSale">Sale</span>
                </div>
                <div class="product-overlay">
                  <button class="quick-view" @click="quickView(product)">Quick View</button>
                  <button class="add-to-cart-btn" @click="addToCart(product)">
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                    </svg>
                    Add to Cart
                  </button>
                </div>
              </div>
              <div class="product-info">
                <span class="product-category">{{ product.category || 'Accessories' }}</span>
                <h3 class="product-name">
                  <router-link :to="`/product/${product.id}`">{{ product.name }}</router-link>
                </h3>
                <div class="product-pricing">
                  <span class="product-price">${{ product.price }} USD</span>
                  <span class="product-original-price" v-if="product.originalPrice">${{ product.originalPrice }} USD</span>
                </div>
                <div class="product-rating" v-if="product.rating">
                  <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= product.rating }">★</span>
                  <span class="review-count">({{ product.reviews }})</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 搜索结果为空时显示 -->
          <div class="no-results" v-else>
            <div class="no-results-icon">
              <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <h3>No products found</h3>
            <p>{{ searchQuery ? `We couldn't find any products matching "${searchQuery}"` : 'No products match your current filters.' }}</p>
            <button class="clear-search-btn" @click="clearFilters">Clear Filters</button>
            
            <div class="suggested-products">
              <h4>Popular Products</h4>
              <div class="product-grid suggested">
                <div class="product-card" v-for="product in suggestedProducts" :key="product.id">
                  <router-link :to="`/product/${product.id}`">
                    <img :src="product.image" :alt="product.name" class="product-image" loading="lazy">
                    <h3 class="product-name">{{ product.name }}</h3>
                    <p class="product-price">${{ product.price }} USD</p>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 加载更多 -->
          <div class="load-more" v-if="displayProducts.length > 0 && displayProducts.length < filteredProducts.length">
            <button class="load-more-btn" @click="loadMore">Load More Products</button>
          </div>
        </main>
      </div>
    </div>
    
    <!-- 快速查看弹窗 -->
    <div class="quick-view-modal" v-if="quickViewProduct" @click.self="closeQuickView">
      <div class="modal-content">
        <button class="modal-close" @click="closeQuickView">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
        <div class="quick-view-content">
          <div class="quick-view-image">
            <img :src="quickViewProduct.image" :alt="quickViewProduct.name">
          </div>
          <div class="quick-view-info">
            <span class="quick-view-category">{{ quickViewProduct.category }}</span>
            <h2 class="quick-view-name">{{ quickViewProduct.name }}</h2>
            <p class="quick-view-price">${{ quickViewProduct.price }} USD</p>
            <p class="quick-view-description">{{ quickViewProduct.description || 'No description available' }}</p>
            <div class="quick-view-specs">
              <span class="spec">Series: {{ quickViewProduct.series }}</span>
              <span class="spec">Capacity: {{ quickViewProduct.capacity }}</span>
            </div>
            <div class="quick-view-actions">
              <button class="add-to-cart-btn" @click="addToCart(quickViewProduct)">Add to Cart</button>
              <router-link :to="`/product/${quickViewProduct.id}`" class="view-details-btn">View Details</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Catalog',
  data() {
    return {
      selectedSeries: '',
      selectedCapacity: '',
      selectedCategory: '',
      searchQuery: '',
      sortOption: 'default',
      viewMode: 'grid',
      priceMin: '',
      priceMax: '',
      products: [],
      newArrivals: [],
      quickViewProduct: null,
      displayCount: 12,
      seriesOptions: ['mediterranean', 'ashstone', 'baroque'],
      capacityOptions: ['6oz', '10oz', '16oz', '20oz', '24oz', '50oz'],
      categories: [
        { id: 'bottle', name: 'Bottle', count: 4 },
        { id: 'tumbler', name: 'Tumbler', count: 5 },
        { id: 'wine-chiller', name: 'Wine Chiller', count: 3 }
      ]
    }
  },
  computed: {
    filteredProducts() {
      let result = this.products
      
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        result = result.filter(product => 
          product.name.toLowerCase().includes(query)
        )
      }
      
      if (this.selectedSeries) {
        result = result.filter(product => 
          product.series === this.selectedSeries
        )
      }
      
      if (this.selectedCapacity) {
        result = result.filter(product => 
          product.capacity === this.selectedCapacity
        )
      }
      
      if (this.selectedCategory) {
        result = result.filter(product => 
          product.category === this.selectedCategory
        )
      }
      
      if (this.priceMin) {
        result = result.filter(product => parseFloat(product.price) >= parseFloat(this.priceMin))
      }
      
      if (this.priceMax) {
        result = result.filter(product => parseFloat(product.price) <= parseFloat(this.priceMax))
      }
      
      return this.sortedProducts(result)
    },
    displayProducts() {
      return this.filteredProducts.slice(0, this.displayCount)
    },
    suggestedProducts() {
      return this.products.slice(0, 4)
    }
  },
  mounted() {
    const query = this.$route.query
    if (query.series) {
      this.selectedSeries = query.series
    }
    if (query.capacity) {
      this.selectedCapacity = query.capacity
    }
    if (query.category) {
      this.selectedCategory = query.category
    }
    if (query.search) {
      this.searchQuery = query.search
    }
    
    this.loadProducts()
    this.loadNewArrivals()
  },
  watch: {
    '$route.query.search'(newVal) {
      this.searchQuery = newVal || ''
    }
  },
  methods: {
    sortedProducts(products) {
      const sorted = [...products]
      switch (this.sortOption) {
        case 'price-asc':
          return sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
        case 'price-desc':
          return sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
        case 'name-asc':
          return sorted.sort((a, b) => a.name.localeCompare(b.name))
        case 'name-desc':
          return sorted.sort((a, b) => b.name.localeCompare(a.name))
        case 'newest':
          return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        default:
          return sorted
      }
    },
    sortProducts() {
      this.displayCount = 12
    },
    applyPriceFilter() {
      this.displayCount = 12
    },
    clearFilters() {
      this.selectedCategory = ''
      this.selectedSeries = ''
      this.selectedCapacity = ''
      this.priceMin = ''
      this.priceMax = ''
      this.sortOption = 'default'
      this.displayCount = 12
    },
    loadMore() {
      this.displayCount += 12
    },
    quickView(product) {
      this.quickViewProduct = product
      document.body.style.overflow = 'hidden'
    },
    closeQuickView() {
      this.quickViewProduct = null
      document.body.style.overflow = ''
    },
    async loadProducts() {
      try {
        const params = new URLSearchParams()
        if (this.selectedSeries) params.append('series', this.selectedSeries)
        if (this.selectedCapacity) params.append('capacity', this.selectedCapacity)
        if (this.selectedCategory) params.append('category', this.selectedCategory)
        
        const response = await fetch(`http://localhost:5000/api/products?${params.toString()}`)
        const data = await response.json()
        this.products = data
      } catch (error) {
        console.error('Error loading products:', error)
        this.products = [
          {
            id: 1,
            name: '50OZ MEDITERRANEAN WINE CHILLER',
            price: 39.99,
            originalPrice: 49.99,
            image: 'https://picsum.photos/400/400?random=20',
            series: 'mediterranean',
            capacity: '50oz',
            category: 'wine-chiller',
            isNew: true,
            isSale: false,
            rating: 4.8,
            reviews: 128,
            description: 'Premium wine chiller with Mediterranean design'
          },
          {
            id: 2,
            name: '24OZ MEDITERRANEAN STYLE BOTTLE',
            price: 32.99,
            image: 'https://picsum.photos/400/400?random=21',
            series: 'mediterranean',
            capacity: '24oz',
            category: 'bottle',
            isNew: false,
            isSale: false,
            rating: 4.6,
            reviews: 89,
            description: 'Stylish bottle perfect for outdoor activities'
          },
          {
            id: 3,
            name: '16OZ MEDITERRANEAN STYLE BOTTLE',
            price: 26.99,
            image: 'https://picsum.photos/400/400?random=22',
            series: 'mediterranean',
            capacity: '16oz',
            category: 'bottle',
            isNew: true,
            isSale: false,
            rating: 4.7,
            reviews: 67,
            description: 'Compact and convenient for everyday use'
          },
          {
            id: 4,
            name: '10OZ MEDITERRANEAN STYLE TUMBLER',
            price: 19.99,
            image: 'https://picsum.photos/400/400?random=23',
            series: 'mediterranean',
            capacity: '10oz',
            category: 'tumbler',
            isNew: false,
            isSale: true,
            rating: 4.5,
            reviews: 112,
            description: 'Double-walled vacuum insulation'
          },
          {
            id: 5,
            name: '50OZ ASHSTONE WINE CHILLER',
            price: 39.99,
            image: 'https://picsum.photos/400/400?random=24',
            series: 'ashstone',
            capacity: '50oz',
            category: 'wine-chiller',
            isNew: false,
            isSale: false,
            rating: 4.9,
            reviews: 45,
            description: 'Elegant ashstone finish'
          },
          {
            id: 6,
            name: '24OZ ASHSTONE FLIP LID BOTTLE',
            price: 32.99,
            originalPrice: 38.99,
            image: 'https://picsum.photos/400/400?random=25',
            series: 'ashstone',
            capacity: '24oz',
            category: 'bottle',
            isNew: false,
            isSale: true,
            rating: 4.4,
            reviews: 78,
            description: 'Flip lid design for easy access'
          },
          {
            id: 7,
            name: '16OZ ASHSTONE TUMBLER',
            price: 23.99,
            image: 'https://picsum.photos/400/400?random=26',
            series: 'ashstone',
            capacity: '16oz',
            category: 'tumbler',
            isNew: true,
            isSale: false,
            rating: 4.6,
            reviews: 34,
            description: 'Sleek and modern design'
          },
          {
            id: 8,
            name: '10OZ ASHSTONE TUMBLER',
            price: 19.99,
            image: 'https://picsum.photos/400/400?random=27',
            series: 'ashstone',
            capacity: '10oz',
            category: 'tumbler',
            isNew: false,
            isSale: false,
            rating: 4.3,
            reviews: 56,
            description: 'Perfect for coffee or tea'
          },
          {
            id: 9,
            name: '20OZ BAROQUE STYLE BOTTLE',
            price: 29.99,
            image: 'https://picsum.photos/400/400?random=28',
            series: 'baroque',
            capacity: '20oz',
            category: 'bottle',
            isNew: true,
            isSale: false,
            rating: 4.7,
            reviews: 23,
            description: 'Ornate baroque styling'
          },
          {
            id: 10,
            name: '16OZ BAROQUE STYLE TUMBLER',
            price: 25.99,
            image: 'https://picsum.photos/400/400?random=29',
            series: 'baroque',
            capacity: '16oz',
            category: 'tumbler',
            isNew: false,
            isSale: false,
            rating: 4.5,
            reviews: 41,
            description: 'Artistic and unique design'
          },
          {
            id: 11,
            name: '6OZ BAROQUE STYLE TUMBLER',
            price: 17.99,
            image: 'https://picsum.photos/400/400?random=30',
            series: 'baroque',
            capacity: '6oz',
            category: 'tumbler',
            isNew: false,
            isSale: true,
            rating: 4.4,
            reviews: 62,
            description: 'Small and charming'
          },
          {
            id: 12,
            name: '50OZ BAROQUE WINE CHILLER',
            price: 42.99,
            image: 'https://picsum.photos/400/400?random=31',
            series: 'baroque',
            capacity: '50oz',
            category: 'wine-chiller',
            isNew: true,
            isSale: false,
            rating: 4.8,
            reviews: 15,
            description: 'Luxurious baroque design'
          }
        ]
      }
    },
    async loadNewArrivals() {
      try {
        const response = await fetch('http://localhost:5000/api/products/new-arrivals')
        const data = await response.json()
        this.newArrivals = data
      } catch (error) {
        console.error('Error loading new arrivals:', error)
        this.newArrivals = this.products.slice(0, 12)
      }
    },
    addToCart(product) {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]')
      const existingItem = cart.find(item => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity++
      } else {
        cart.push({
          ...product,
          quantity: 1
        })
      }
      
      localStorage.setItem('cart', JSON.stringify(cart))
      window.dispatchEvent(new Event('update-cart'))
      
      this.$toast?.success('Added to cart!') || alert('Added to cart!')
    },
    buyNow(product) {
      const cart = [{
        ...product,
        quantity: 1
      }]
      
      localStorage.setItem('cart', JSON.stringify(cart))
      window.dispatchEvent(new Event('update-cart'))
      this.$router.push('/checkout')
    }
  }
}
</script>

<style scoped>
.catalog {
  padding: 80px 0;
  background: var(--color-gray-100);
}

.catalog-header {
  margin-bottom: 40px;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

.catalog-body {
  display: flex;
  gap: 40px;
}

.filter-sidebar {
  width: 280px;
  flex-shrink: 0;
  background: white;
  border-radius: var(--radius-lg);
  padding: 24px;
  box-shadow: var(--shadow-sm);
}

.sidebar-section {
  margin-bottom: 28px;
}

.sidebar-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-gray-900);
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.filter-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.filter-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  cursor: pointer;
  color: var(--color-gray-700);
  font-size: 0.95rem;
  transition: color 0.2s;
}

.filter-list li:hover {
  color: var(--color-primary);
}

.filter-list li.active {
  color: var(--color-primary);
  font-weight: 500;
}

.filter-checkbox {
  width: 18px;
  height: 18px;
  border: 2px solid var(--color-gray-300);
  border-radius: 4px;
  flex-shrink: 0;
  transition: all 0.2s;
}

.filter-checkbox.checked {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.filter-count {
  margin-left: auto;
  color: var(--color-gray-400);
  font-size: 0.875rem;
}

.price-range {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
}

.price-input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
}

.price-separator {
  color: var(--color-gray-400);
}

.apply-price-btn {
  padding: 10px;
  background: var(--color-gray-100);
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.apply-price-btn:hover {
  background: var(--color-gray-200);
}

.clear-filters {
  width: 100%;
  padding: 12px;
  background: transparent;
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all 0.2s;
}

.clear-filters:hover {
  background: var(--color-gray-100);
  border-color: var(--color-gray-400);
}

.catalog-main {
  flex: 1;
  min-width: 0;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 16px;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort-label {
  font-size: 0.95rem;
  color: var(--color-gray-600);
}

.sort-select {
  padding: 10px 16px;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  background: white;
  cursor: pointer;
}

.view-toggle {
  display: flex;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.view-btn {
  padding: 10px 16px;
  background: white;
  border: none;
  cursor: pointer;
  color: var(--color-gray-500);
  transition: all 0.2s;
}

.view-btn:hover {
  background: var(--color-gray-50);
}

.view-btn.active {
  background: var(--color-gray-100);
  color: var(--color-primary);
}

.result-count {
  font-size: 0.95rem;
  color: var(--color-gray-600);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
}

.product-grid.list {
  grid-template-columns: 1fr;
}

.product-grid.list .product-card {
  display: flex;
  align-items: center;
  gap: 24px;
}

.product-grid.list .product-image-container {
  width: 200px;
  height: 200px;
  flex-shrink: 0;
}

.product-grid.suggested {
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.product-card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.product-image-container {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-badges {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 8px;
}

.badge {
  padding: 4px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 20px;
}

.badge.new {
  background: var(--color-primary);
  color: white;
}

.badge.sale {
  background: #ff4d4f;
  color: white;
}

.product-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  opacity: 0;
  transition: opacity 0.3s;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.quick-view,
.add-to-cart-btn {
  padding: 12px 20px;
  background: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: transform 0.2s, background 0.2s;
}

.quick-view:hover,
.add-to-cart-btn:hover {
  transform: scale(1.05);
}

.add-to-cart-btn {
  background: var(--color-primary);
  color: white;
}

.add-to-cart-btn:hover {
  background: var(--color-primary-hover);
}

.product-info {
  padding: 20px;
}

.product-category {
  font-size: 0.8rem;
  color: var(--color-gray-400);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.product-name {
  margin: 8px 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-gray-900);
}

.product-name a {
  text-decoration: none;
  color: inherit;
}

.product-pricing {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

.product-original-price {
  font-size: 0.95rem;
  color: var(--color-gray-400);
  text-decoration: line-through;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
}

.star {
  font-size: 1rem;
  color: var(--color-gray-300);
}

.star.filled {
  color: #ffc107;
}

.review-count {
  font-size: 0.85rem;
  color: var(--color-gray-400);
}

.no-results {
  text-align: center;
  padding: 80px 20px;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.no-results-icon {
  color: var(--color-gray-300);
  margin-bottom: 24px;
}

.no-results h3 {
  font-size: 1.5rem;
  color: var(--color-gray-900);
  margin-bottom: 10px;
}

.no-results p {
  color: var(--color-gray-500);
  margin-bottom: 30px;
}

.clear-search-btn {
  display: inline-block;
  padding: 12px 30px;
  background: var(--color-primary);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-md);
  font-weight: 500;
  transition: background 0.3s;
}

.clear-search-btn:hover {
  background: var(--color-primary-hover);
}

.suggested-products {
  margin-top: 40px;
}

.suggested-products h4 {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-gray-900);
  margin-bottom: 20px;
}

.load-more {
  text-align: center;
  margin-top: 40px;
}

.load-more-btn {
  padding: 14px 40px;
  background: transparent;
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-gray-700);
  cursor: pointer;
  transition: all 0.3s;
}

.load-more-btn:hover {
  background: var(--color-gray-50);
  border-color: var(--color-gray-400);
}

.quick-view-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-content {
  position: relative;
  background: white;
  border-radius: var(--radius-xl);
  max-width: 900px;
  width: 90%;
  max-height: 90vh;
  overflow: hidden;
  animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.5);
  border: none;
  border-radius: 50%;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: background 0.2s;
}

.modal-close:hover {
  background: rgba(0, 0, 0, 0.7);
}

.quick-view-content {
  display: flex;
}

.quick-view-image {
  width: 50%;
  aspect-ratio: 1;
  background: var(--color-gray-50);
}

.quick-view-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.quick-view-info {
  width: 50%;
  padding: 40px;
  display: flex;
  flex-direction: column;
}

.quick-view-category {
  font-size: 0.85rem;
  color: var(--color-gray-400);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.quick-view-name {
  margin: 12px 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

.quick-view-price {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-gray-900);
}

.quick-view-description {
  margin-top: 16px;
  font-size: 0.95rem;
  color: var(--color-gray-600);
  line-height: 1.6;
}

.quick-view-specs {
  margin-top: 20px;
  display: flex;
  gap: 20px;
}

.spec {
  font-size: 0.9rem;
  color: var(--color-gray-500);
}

.quick-view-actions {
  margin-top: auto;
  display: flex;
  gap: 12px;
}

.view-details-btn {
  flex: 1;
  padding: 14px;
  background: transparent;
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-gray-700);
  text-decoration: none;
  text-align: center;
  transition: all 0.2s;
}

.view-details-btn:hover {
  background: var(--color-gray-50);
}

@media (max-width: 1200px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .product-grid.suggested {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 1024px) {
  .filter-sidebar {
    display: none;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .toolbar {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .product-grid.suggested {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .quick-view-content {
    flex-direction: column;
  }
  
  .quick-view-image,
  .quick-view-info {
    width: 100%;
  }
  
  .quick-view-image {
    aspect-ratio: 1;
  }
  
  .quick-view-info {
    padding: 24px;
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
  
  .product-grid.suggested {
    grid-template-columns: 1fr;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .catalog {
    background: var(--color-gray-200);
  }
  
  .filter-sidebar {
    background: var(--color-gray-100);
  }
  
  .sidebar-title {
    color: var(--color-gray-900);
  }
  
  .filter-list li {
    color: var(--color-gray-800);
  }
  
  .filter-list li.active {
    color: var(--color-primary);
  }
  
  .filter-checkbox {
    background: var(--color-gray-200);
    border-color: var(--color-gray-400);
  }
  
  .filter-checkbox.checked {
    background: var(--color-primary);
    border-color: var(--color-primary);
  }
  
  .filter-count {
    color: var(--color-gray-500);
  }
  
  .price-input {
    background: var(--color-gray-200);
    border-color: var(--color-gray-400);
    color: var(--color-gray-900);
  }
  
  .apply-price-btn {
    background: var(--color-gray-200);
    color: var(--color-gray-900);
  }
  
  .clear-filters {
    background: transparent;
    border-color: var(--color-gray-400);
    color: var(--color-gray-700);
  }
  
  .sort-select {
    background: var(--color-gray-100);
    border-color: var(--color-gray-400);
    color: var(--color-gray-900);
  }
  
  .view-btn {
    background: var(--color-gray-100);
    color: var(--color-gray-600);
  }
  
  .view-btn.active {
    background: var(--color-gray-200);
    color: var(--color-primary);
  }
  
  .product-card {
    background: var(--color-gray-100);
  }
  
  .product-name {
    color: var(--color-gray-900);
  }
  
  .product-price {
    color: var(--color-gray-900);
  }
  
  .product-category {
    color: var(--color-gray-500);
  }
  
  .quick-view-modal {
    background: rgba(0, 0, 0, 0.8);
  }
  
  .modal-content {
    background: var(--color-gray-100);
  }
  
  .quick-view-info {
    background: var(--color-gray-100);
  }
  
  .quick-view-name,
  .quick-view-price {
    color: var(--color-gray-900);
  }
  
  .quick-view-description,
  .quick-view-category {
    color: var(--color-gray-500);
  }
  
  .view-details-btn {
    background: var(--color-gray-200);
    border-color: var(--color-gray-400);
    color: var(--color-gray-900);
  }
  
  .view-details-btn:hover {
    background: var(--color-gray-300);
  }
  
  .no-results {
    background: var(--color-gray-100);
  }
  
  .no-results h3 {
    color: var(--color-gray-900);
  }
  
  .no-results p {
    color: var(--color-gray-500);
  }
  
  .load-more-btn {
    background: transparent;
    border-color: var(--color-gray-400);
    color: var(--color-gray-700);
  }
  
  .load-more-btn:hover {
    background: var(--color-gray-200);
  }
}
</style>