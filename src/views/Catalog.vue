<template>
  <div class="catalog">
    <div class="container">
      <header class="catalog-header">
        <h1 class="page-title">
          {{ searchQuery ? `Search Results for "${searchQuery}"` : 'All Products' }}
        </h1>
        <p class="page-subtitle" v-if="!searchQuery">
          {{ filteredProducts.length }} items · Curated collections for every mood
        </p>
      </header>

      <div class="catalog-body">
        <!-- Mobile Filter Toggle -->
        <button
          class="mobile-filter-btn"
          @click="showMobileFilters = !showMobileFilters"
          aria-label="Toggle filters"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" />
          </svg>
          Filters
        </button>

        <!-- Backdrop for mobile -->
        <div
          class="filter-backdrop"
          v-if="showMobileFilters"
          @click="showMobileFilters = false"
        ></div>

        <!-- Sidebar -->
        <aside
          class="filter-sidebar"
          :class="{ 'mobile-open': showMobileFilters }"
          v-show="!searchQuery || showMobileFilters"
        >
          <div class="sidebar-header">
            <h2 class="sidebar-heading">Filters</h2>
            <button
              class="sidebar-close"
              @click="showMobileFilters = false"
              aria-label="Close filters"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          </div>

          <!-- Series Filter -->
          <div class="filter-section">
            <h3 class="filter-section-title">Series</h3>
            <div class="chip-group">
              <button
                class="filter-chip"
                :class="{ active: !selectedSeries }"
                @click="selectedSeries = ''; syncQueryToFilters(); showMobileFilters = false"
              >
                All
              </button>
              <button
                v-for="s in seriesOptions"
                :key="s"
                class="filter-chip"
                :class="{ active: selectedSeries === s }"
                @click="selectedSeries = s; syncQueryToFilters(); showMobileFilters = false"
              >
                {{ formatSeriesName(s) }}
              </button>
            </div>
          </div>

          <!-- Category Filter -->
          <div class="filter-section">
            <h3 class="filter-section-title">Category</h3>
            <div class="chip-group">
              <button
                class="filter-chip"
                :class="{ active: !selectedCategory }"
                @click="selectedCategory = ''; syncQueryToFilters(); showMobileFilters = false"
              >
                All
              </button>
              <button
                v-for="cat in categories"
                :key="cat.id"
                class="filter-chip"
                :class="{ active: selectedCategory === cat.id }"
                @click="selectedCategory = cat.id; syncQueryToFilters(); showMobileFilters = false"
              >
                {{ cat.name }}
              </button>
            </div>
          </div>

          <!-- Price Range Filter -->
          <div class="filter-section">
            <h3 class="filter-section-title">Price Range</h3>
            <div class="chip-group">
              <button
                class="filter-chip"
                :class="{ active: !priceMin && !priceMax }"
                @click="priceMin = ''; priceMax = ''; syncQueryToFilters(); displayCount = 12;"
              >
                All
              </button>
              <button
                class="filter-chip"
                :class="{ active: !priceMin && priceMax === '25' }"
                @click="priceMin = ''; priceMax = '25'; syncQueryToFilters(); displayCount = 12;"
              >
                Under $25
              </button>
              <button
                class="filter-chip"
                :class="{ active: priceMin === '25' && priceMax === '30' }"
                @click="priceMin = '25'; priceMax = '30'; syncQueryToFilters(); displayCount = 12;"
              >
                $25 – $30
              </button>
              <button
                class="filter-chip"
                :class="{ active: priceMin === '30' && priceMax === '35' }"
                @click="priceMin = '30'; priceMax = '35'; syncQueryToFilters(); displayCount = 12;"
              >
                $30 – $35
              </button>
              <button
                class="filter-chip"
                :class="{ active: priceMin === '35' && !priceMax }"
                @click="priceMin = '35'; priceMax = ''; syncQueryToFilters(); displayCount = 12;"
              >
                $35+
              </button>
            </div>
          </div>

          <!-- Color Filter -->
          <div class="filter-section">
            <h3 class="filter-section-title">Color</h3>
            <div class="color-swatches">
              <button
                v-for="color in colorOptions"
                :key="color.name"
                class="color-swatch"
                :class="{ active: selectedColor === color.name }"
                :style="{ backgroundColor: color.hex }"
                :title="color.label"
                @click="selectedColor = selectedColor === color.name ? '' : color.name; syncQueryToFilters(); displayCount = 12;"
                aria-label="Filter by {{ color.label }}"
              >
                <svg
                  v-if="selectedColor === color.name"
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="currentColor"
                >
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Clear Filters -->
          <button
            class="clear-filters-btn"
            @click="clearFilters(); showMobileFilters = false"
          >
            Clear All Filters
          </button>
        </aside>

        <!-- Main Content -->
        <main class="catalog-main">
          <!-- Toolbar -->
          <div class="toolbar">
            <div class="result-count">
              <span class="count-number">{{ displayProducts.length }}</span>
              products found
            </div>

            <div class="toolbar-actions">
              <!-- Sort Dropdown -->
              <div class="sort-wrapper">
                <label class="sort-label" for="sort-select">Sort by</label>
                <div class="sort-select-wrap">
                  <select
                    id="sort-select"
                    v-model="sortOption"
                    @change="sortProducts"
                    class="sort-select"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    <option value="default">Default</option>
                  </select>
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="sort-chevron"
                  >
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </div>
              </div>

              <!-- View Toggle -->
              <div class="view-toggle">
                <button
                  class="view-btn"
                  :class="{ active: viewMode === 'grid' }"
                  @click="viewMode = 'grid'"
                  aria-label="Grid view"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M3 3h8v8H3V3zm0 10h8v8H3v-8zm10-10h8v8h-8V3zm0 10h8v8h-8v-8z" />
                  </svg>
                </button>
                <button
                  class="view-btn"
                  :class="{ active: viewMode === 'list' }"
                  @click="viewMode = 'list'"
                  aria-label="List view"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Product Grid -->
          <div
            :class="['product-grid', viewMode]"
            v-if="displayProducts.length > 0"
          >
            <article
              class="product-card"
              v-for="(product, index) in displayProducts"
              :key="product.id"
              :data-index="index"
              @click="goToProduct(product)"
            >
              <div class="product-image-wrap">
                <router-link :to="`/product/${product.id}`" class="product-image-link" @click.stop>
                  <img
                    :src="product.image"
                    :alt="product.name"
                    class="product-image"
                    loading="lazy"
                    width="400"
                    height="300"
                  />
                </router-link>

                <!-- Series color tag -->
                <span
                  class="series-tag"
                  :style="{ backgroundColor: getSeriesSwatch(product.series) }"
                  :title="formatSeriesName(product.series)"
                ></span>

                <!-- Badges -->
                <div class="product-badges">
                  <span class="badge badge-new" v-if="product.isNew">New</span>
                  <span class="badge badge-sale" v-if="product.isSale">Sale</span>
                </div>

                <!-- Hover overlay with Add to Cart -->
                <div class="product-hover">
                  <button
                    class="add-to-cart-slide"
                    @click.stop="addToCart(product)"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="currentColor"
                    >
                      <path
                        d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"
                      />
                    </svg>
                    Add to Cart
                  </button>
                </div>
              </div>

              <div class="product-body">
                <span class="product-category">{{
                  product.category || 'Accessories'
                }}</span>
                <h3 class="product-name">
                  <router-link :to="`/product/${product.id}`" @click.stop>{{
                    product.name
                  }}</router-link>
                </h3>
                <div class="product-footer">
                  <div class="product-pricing">
                    <span class="product-price">${{ product.price }}</span>
                    <span
                      class="product-original-price"
                      v-if="product.originalPrice"
                      >${{ product.originalPrice }}</span
                    >
                  </div>
                  <div
                    class="product-rating"
                    v-if="product.rating && product.rating > 0"
                  >
                    <span
                      v-for="i in 5"
                      :key="i"
                      class="star"
                      :class="{ filled: i <= Math.round(product.rating) }"
                      >★</span
                    >
                    <span class="review-count">({{ product.reviews }})</span>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <!-- No Results -->
          <div class="no-results" v-else>
            <div class="no-results-icon">
              <svg
                viewBox="0 0 24 24"
                width="56"
                height="56"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <h3>No products found</h3>
            <p>
              {{
                searchQuery
                  ? `We couldn't find any products matching "${searchQuery}"`
                  : 'No products match your current filters.'
              }}
            </p>
            <button class="clear-search-btn" @click="clearFilters">
              Clear Filters
            </button>

            <div class="suggested-products" v-if="suggestedProducts.length > 0">
              <h4>You might also like</h4>
              <div class="product-grid suggested">
                <div
                  class="product-card"
                  v-for="product in suggestedProducts"
                  :key="product.id"
                >
                  <router-link :to="`/product/${product.id}`">
                    <img
                      :src="product.image"
                      :alt="product.name"
                      class="product-image"
                      loading="lazy"
                    />
                    <h3 class="product-name">{{ product.name }}</h3>
                    <p class="product-price">${{ product.price }}</p>
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <!-- Load More -->
          <div
            class="load-more"
            v-if="
              displayProducts.length > 0 &&
              displayProducts.length < filteredProducts.length
            "
          >
            <button class="load-more-btn" @click="loadMore">
              Load More Products
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
              >
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </button>
          </div>
        </main>
      </div>
    </div>

    <!-- Quick View Modal -->
    <div
      class="quick-view-modal"
      v-if="quickViewProduct"
      @click.self="closeQuickView"
    >
      <div class="modal-content">
        <button class="modal-close" @click="closeQuickView">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>
        <div class="quick-view-content">
          <div class="quick-view-image">
            <img :src="quickViewProduct.image" :alt="quickViewProduct.name" />
          </div>
          <div class="quick-view-info">
            <span class="quick-view-category">{{
              quickViewProduct.category
            }}</span>
            <h2 class="quick-view-name">{{ quickViewProduct.name }}</h2>
            <p class="quick-view-price">${{ quickViewProduct.price }} USD</p>
            <p class="quick-view-description">
              {{ quickViewProduct.description || 'No description available' }}
            </p>
            <div class="quick-view-specs">
              <span class="spec">Series: {{ quickViewProduct.series }}</span>
              <span class="spec">Capacity: {{ quickViewProduct.capacity }}</span>
            </div>
            <div class="quick-view-actions">
              <button
                class="add-to-cart-btn"
                @click="addToCart(quickViewProduct)"
              >
                Add to Cart
              </button>
              <router-link
                :to="`/product/${quickViewProduct.id}`"
                class="view-details-btn"
                >View Details</router-link
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import request from '../api/config';
import { getProductImage } from '../utils/productImages';

export default {
  name: 'Catalog',
  data() {
    return {
      selectedSeries: '',
      selectedCapacity: '',
      selectedCategory: '',
      selectedColor: '',
      searchQuery: '',
      sortOption: 'default',
      viewMode: 'grid',
      showMobileFilters: false,
      priceMin: '',
      priceMax: '',
      products: [],
      newArrivals: [],
      quickViewProduct: null,
      displayCount: 12,
      seriesOptions: [
        'summer-cool',
        'sweet-cool',
        'girly-dream',
        'elegant-floral',
        'classic-minimalist',
        'fantasy-theme',
        'holiday-limited',
        'luxury-premium',
      ],
      capacityOptions: ['12oz', '16oz', '20oz', '24oz', '32oz'],
      categories: [
        { id: 'tumbler', name: 'Tumbler', count: 11 },
        { id: 'straw-cup', name: 'Straw Cup', count: 1 },
        { id: 'large-tumbler', name: 'Large Tumbler', count: 2 },
        { id: 'mug', name: 'Mug', count: 1 },
      ],
      colorOptions: [
        { name: 'cream', label: 'Cream', hex: '#FFF8F0' },
        { name: 'blush', label: 'Blush', hex: '#FFE8EE' },
        { name: 'baby-blue', label: 'Baby Blue', hex: '#E8F0FE' },
        { name: 'mint', label: 'Mint', hex: '#E8F5E9' },
        { name: 'lavender', label: 'Lavender', hex: '#F3E8FF' },
        { name: 'apricot', label: 'Apricot', hex: '#FFE8CC' },
        { name: 'peach', label: 'Peach', hex: '#FFD9B3' },
        { name: 'gray', label: 'Gray', hex: '#E0E0E0' },
      ],
      seriesColorMap: {
        'summer-cool': '#E8F0FE',
        'sweet-cool': '#FFE8EE',
        'girly-dream': '#FFE8EE',
        'elegant-floral': '#E8F5E9',
        'classic-minimalist': '#FFF8F0',
        'fantasy-theme': '#F3E8FF',
        'holiday-limited': '#FFE8CC',
        'luxury-premium': '#FFD9B3',
      },
    };
  },
  computed: {
    filteredProducts() {
      let result = this.products;

      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        result = result.filter((product) =>
          product.name.toLowerCase().includes(query)
        );
      }

      if (this.selectedSeries) {
        result = result.filter(
          (product) => product.series === this.selectedSeries
        );
      }

      if (this.selectedCapacity) {
        result = result.filter(
          (product) => product.capacity === this.selectedCapacity
        );
      }

      if (this.selectedCategory) {
        result = result.filter(
          (product) => product.category === this.selectedCategory
        );
      }

      if (this.priceMin) {
        result = result.filter(
          (product) => parseFloat(product.price) >= parseFloat(this.priceMin)
        );
      }

      if (this.priceMax) {
        result = result.filter(
          (product) => parseFloat(product.price) <= parseFloat(this.priceMax)
        );
      }

      if (this.selectedColor) {
        result = result.filter((product) => {
          const seriesColor = this.seriesColorMap[product.series];
          const selectedHex = this.colorOptions.find(
            (c) => c.name === this.selectedColor
          )?.hex;
          return seriesColor === selectedHex;
        });
      }

      return this.sortedProducts(result);
    },
    displayProducts() {
      return this.filteredProducts.slice(0, this.displayCount);
    },
    suggestedProducts() {
      return this.products.slice(0, 4);
    },
  },
  mounted() {
    this.applyQueryFilters();
    this.loadProducts();
    this.loadNewArrivals();
  },
  watch: {
    '$route.query': {
      deep: true,
      handler() {
        this.applyQueryFilters();
      },
    },
  },
  methods: {
    normalizeFilterParam(val) {
      if (!val) return '';
      return String(val).trim().toLowerCase().replace(/\s+/g, '-');
    },
    applyQueryFilters() {
      const q = this.$route.query;
      if (q.series) this.selectedSeries = this.normalizeFilterParam(q.series);
      else this.selectedSeries = '';
      if (q.capacity) this.selectedCapacity = this.normalizeFilterParam(q.capacity);
      else this.selectedCapacity = '';
      if (q.category) this.selectedCategory = this.normalizeFilterParam(q.category);
      else this.selectedCategory = '';
      if (q.search) this.searchQuery = String(q.search).trim();
      else this.searchQuery = '';
      if (q.priceMin) this.priceMin = String(q.priceMin).trim();
      else this.priceMin = '';
      if (q.priceMax) this.priceMax = String(q.priceMax).trim();
      else this.priceMax = '';
      if (q.color) this.selectedColor = String(q.color).trim();
      else this.selectedColor = '';
      if (q.sort) this.sortOption = String(q.sort).trim();
      else this.sortOption = 'default';
    },
    syncQueryToFilters() {
      const query = {};
      if (this.selectedSeries) query.series = this.selectedSeries;
      if (this.selectedCapacity) query.capacity = this.selectedCapacity;
      if (this.selectedCategory) query.category = this.selectedCategory;
      if (this.searchQuery) query.search = this.searchQuery;
      if (this.priceMin) query.priceMin = this.priceMin;
      if (this.priceMax) query.priceMax = this.priceMax;
      if (this.selectedColor) query.color = this.selectedColor;
      if (this.sortOption && this.sortOption !== 'default') query.sort = this.sortOption;
      this.$router.replace({ query }).catch(() => {});
    },
    formatSeriesName(series) {
      if (!series) return '';
      return series
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    },
    goToProduct(product) {
      console.log('跳转商品 id:', product.id, '名称:', product.name);
      this.$router.push(`/product/${product.id}`);
    },
    getSeriesSwatch(series) {
      return this.seriesColorMap[series] || '#F5A623';
    },
    sortedProducts(products) {
      const sorted = [...products];
      switch (this.sortOption) {
        case 'price-asc':
          return sorted.sort(
            (a, b) => parseFloat(a.price) - parseFloat(b.price)
          );
        case 'price-desc':
          return sorted.sort(
            (a, b) => parseFloat(b.price) - parseFloat(a.price)
          );
        case 'name-asc':
          return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
          return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'newest':
          return sorted.sort(
            (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
          );
        default:
          return sorted;
      }
    },
    sortProducts() {
      this.displayCount = 12;
      this.syncQueryToFilters();
    },
    applyPriceFilter() {
      this.displayCount = 12;
      this.syncQueryToFilters();
    },
    clearFilters() {
      this.selectedCategory = '';
      this.selectedSeries = '';
      this.selectedCapacity = '';
      this.selectedColor = '';
      this.priceMin = '';
      this.priceMax = '';
      this.sortOption = 'default';
      this.displayCount = 12;
      this.searchQuery = '';
      this.$router.replace({ query: {} }).catch(() => {});
    },
    loadMore() {
      this.displayCount += 12;
    },
    quickView(product) {
      this.quickViewProduct = product;
      document.body.style.overflow = 'hidden';
    },
    closeQuickView() {
      this.quickViewProduct = null;
      document.body.style.overflow = '';
    },
    async loadProducts() {
      try {
        const response = await request('/api/products');
        const data = await response.json();
        if (data && data.length > 0) {
          this.products = data.map(p => ({ ...p, image: getProductImage(p.image) }));
          this.updateCategoryCounts();
        } else {
          console.warn('API returned empty products, using fallback data');
          this.products = this.getFallbackProducts();
          this.updateCategoryCounts();
        }
      } catch (error) {
        console.error('Error loading products:', error);
        this.products = this.getFallbackProducts();
        this.updateCategoryCounts();
      }
    },
    updateCategoryCounts() {
      this.categories = this.categories.map(cat => ({
        ...cat,
        count: this.products.filter(p => p.category === cat.id).length,
      }));
    },
    getFallbackProducts() {
      const fallbackProducts = [
        {
          id: 1,
          name: 'Striped Star Thermal Flask',
          price: 26.99,
          image: '/images/products/product-1.jpg',
          series: 'summer-cool',
          capacity: '16oz',
          category: 'tumbler',
          isNew: true,
          isSale: false,
          rating: 4.7,
          reviews: 45,
          description: 'Blue and white stripes with star pattern',
        },
        {
          id: 2,
          name: 'Fruit Party Straw Cup',
          price: 29.99,
          image: '/images/products/product-2.jpg',
          series: 'summer-cool',
          capacity: '24oz',
          category: 'straw-cup',
          isNew: true,
          isSale: false,
          rating: 4.8,
          reviews: 67,
          description: 'Fruit pattern transparent straw cup',
        },
        {
          id: 3,
          name: 'Hot Girl Large Thermal Flask',
          price: 34.99,
          originalPrice: 39.99,
          image: '/images/products/product-3.jpg',
          series: 'sweet-cool',
          capacity: '32oz',
          category: 'large-tumbler',
          isNew: false,
          isSale: true,
          rating: 4.6,
          reviews: 89,
          description: 'Y2K style large capacity flask',
        },
        {
          id: 4,
          name: 'Punk Rivet Thermal Flask',
          price: 28.99,
          image: '/images/products/product-4.jpg',
          series: 'sweet-cool',
          capacity: '20oz',
          category: 'tumbler',
          isNew: false,
          isSale: false,
          rating: 4.5,
          reviews: 34,
          description: 'Punk rivet and chain design',
        },
        {
          id: 5,
          name: 'Ballet Lace Bow Thermal Flask',
          price: 27.99,
          image: '/images/products/product-5.jpg',
          series: 'girly-dream',
          capacity: '16oz',
          category: 'tumbler',
          isNew: true,
          isSale: false,
          rating: 4.9,
          reviews: 56,
          description: 'Lace trim with ballet bow',
        },
        {
          id: 6,
          name: 'Cute Bunny Bow Thermal Flask',
          price: 24.99,
          image: '/images/products/product-6.jpg',
          series: 'girly-dream',
          capacity: '16oz',
          category: 'tumbler',
          isNew: false,
          isSale: false,
          rating: 4.7,
          reviews: 78,
          description: 'Cute bunny pattern flask',
        },
        {
          id: 7,
          name: 'Lily Floral Thermal Flask',
          price: 29.99,
          image: '/images/products/product-7.jpg',
          series: 'elegant-floral',
          capacity: '20oz',
          category: 'tumbler',
          isNew: false,
          isSale: false,
          rating: 4.8,
          reviews: 41,
          description: 'Elegant lily floral design',
        },
        {
          id: 8,
          name: 'Spring Garden Ceramic Mug',
          price: 19.99,
          image: '/images/products/product-8.jpg',
          series: 'elegant-floral',
          capacity: '12oz',
          category: 'mug',
          isNew: true,
          isSale: false,
          rating: 4.6,
          reviews: 23,
          description: 'Ceramic mug with floral pattern',
        },
        {
          id: 9,
          name: 'Ginkgo Autumn Thermal Flask',
          price: 26.99,
          image: '/images/products/product-9.jpg',
          series: 'elegant-floral',
          capacity: '16oz',
          category: 'tumbler',
          isNew: false,
          isSale: false,
          rating: 4.5,
          reviews: 37,
          description: 'Golden ginkgo leaf design',
        },
        {
          id: 10,
          name: 'Classic Polka Dot Flask',
          price: 22.99,
          originalPrice: 27.99,
          image: '/images/products/product-10.jpg',
          series: 'classic-minimalist',
          capacity: '16oz',
          category: 'tumbler',
          isNew: false,
          isSale: true,
          rating: 4.4,
          reviews: 92,
          description: 'Timeless polka dot pattern',
        },
        {
          id: 11,
          name: 'Quilted Diamond Pattern Flask',
          price: 25.99,
          image: '/images/products/product-11.jpg',
          series: 'classic-minimalist',
          capacity: '16oz',
          category: 'tumbler',
          isNew: false,
          isSale: false,
          rating: 4.6,
          reviews: 28,
          description: 'Chanel-style quilted pattern',
        },
        {
          id: 12,
          name: 'Starry Night Glow Flask',
          price: 32.99,
          image: '/images/products/product-12.jpg',
          series: 'fantasy-theme',
          capacity: '20oz',
          category: 'tumbler',
          isNew: true,
          isSale: false,
          rating: 4.9,
          reviews: 51,
          description: 'Glow-in-the-dark star pattern',
        },
        {
          id: 13,
          name: 'Desert Cactus Thermal Flask',
          price: 24.99,
          image: '/images/products/product-13.jpg',
          series: 'fantasy-theme',
          capacity: '16oz',
          category: 'tumbler',
          isNew: false,
          isSale: false,
          rating: 4.5,
          reviews: 33,
          description: 'Desert sunset cactus pattern',
        },
        {
          id: 14,
          name: 'Aladdin Magic Thermal Flask',
          price: 30.99,
          image: '/images/products/product-14.jpg',
          series: 'fantasy-theme',
          capacity: '20oz',
          category: 'tumbler',
          isNew: true,
          isSale: false,
          rating: 4.7,
          reviews: 44,
          description: 'Arabian floral design',
        },
        {
          id: 15,
          name: 'Christmas Fair Isle Bear Flask',
          price: 27.99,
          image: '/images/products/product-15.jpg',
          series: 'holiday-limited',
          capacity: '16oz',
          category: 'tumbler',
          isNew: true,
          isSale: false,
          rating: 4.8,
          reviews: 29,
          description: 'Fair Isle snowflake and bear pattern',
        },
        {
          id: 16,
          name: 'Pearl Handle Large Flask',
          price: 39.99,
          image: '/images/products/product-16.jpg',
          series: 'luxury-premium',
          capacity: '32oz',
          category: 'large-tumbler',
          isNew: true,
          isSale: false,
          rating: 4.9,
          reviews: 57,
          description: 'Pearl handle luxury design',
        },
      ];
      return fallbackProducts.map(p => ({ ...p, image: getProductImage(p.image) }));
    },
    async loadNewArrivals() {
      try {
        const response = await request('/api/products/new-arrivals');
        const data = await response.json();
        if (data && data.length > 0) {
          this.newArrivals = data.map(p => ({ ...p, image: getProductImage(p.image) }));
        } else {
          this.newArrivals = this.products.slice(0, 12);
        }
      } catch (error) {
        console.error('Error loading new arrivals:', error);
        this.newArrivals = this.products.slice(0, 12);
      }
    },
    addToCart(product) {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existingItem = cart.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({
          ...product,
          quantity: 1,
        });
      }

      localStorage.setItem('cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('update-cart'));

      this.$toast?.success('Added to cart!') || alert('Added to cart!');
    },
    buyNow(product) {
      const cart = [
        {
          ...product,
          quantity: 1,
        },
      ];

      localStorage.setItem('cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('update-cart'));
      this.$router.push('/checkout');
    },
  },
};
</script>

<style scoped>
/* ============================================
   Catalog Page — TICORE Design System
   ============================================ */

.catalog {
  padding: 80px 0;
  background: var(--color-bg);
  min-height: calc(100vh - var(--nav-height, 72px));
}

/* ---- HEADER ---- */
.catalog-header {
  margin-bottom: 48px;
  text-align: center;
}

.page-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-5xl);
  font-weight: var(--weight-extrabold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
  letter-spacing: -0.02em;
}

.page-subtitle {
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  font-weight: var(--weight-regular);
}

/* ---- LAYOUT ---- */
.catalog-body {
  display: flex;
  gap: var(--space-2xl);
  align-items: flex-start;
}

/* ============================================
   SIDEBAR FILTERS
   ============================================ */

.filter-sidebar {
  width: 280px;
  flex-shrink: 0;
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--space-xl);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: calc(var(--nav-height, 72px) + var(--space-lg));
  max-height: calc(100vh - var(--nav-height, 72px) - var(--space-2xl));
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--color-border) transparent;
}

.filter-sidebar::-webkit-scrollbar {
  width: 6px;
}

.filter-sidebar::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: var(--radius-full);
}

.sidebar-header {
  display: none;
}

.filter-section {
  margin-bottom: var(--space-xl);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-border-light);
}

.filter-section:last-of-type {
  border-bottom: none;
  margin-bottom: var(--space-lg);
}

.filter-section-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-md);
}

/* Chip group for Series / Category / Price */
.chip-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-text-secondary);
  background: var(--color-surface-alt);
  border: 1.5px solid transparent;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.filter-chip:hover {
  color: var(--color-primary);
  background: var(--color-primary-50);
}

.filter-chip.active {
  color: var(--color-primary);
  background: var(--color-primary-50);
  border-color: var(--color-primary);
  font-weight: var(--weight-semibold);
}

/* Color swatches */
.color-swatches {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm);
}

.color-swatch {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-full);
  border: 2px solid var(--color-border);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.color-swatch:hover {
  transform: scale(1.1);
  box-shadow: var(--shadow-sm);
}

.color-swatch.active {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary-50);
  transform: scale(1.05);
}

.color-swatch.active svg {
  color: var(--color-primary);
}

/* Clear filters button */
.clear-filters-btn {
  width: 100%;
  padding: var(--space-sm) var(--space-md);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.clear-filters-btn:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: var(--color-primary-50);
}

/* Mobile filter button */
.mobile-filter-btn {
  display: none;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-sm) var(--space-lg);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
  background: var(--color-surface);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  box-shadow: var(--shadow-xs);
  transition: all var(--transition-fast);
  margin-bottom: var(--space-lg);
}

.mobile-filter-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  z-index: 999;
  animation: fadeIn 0.2s ease;
}

/* ============================================
   MAIN CONTENT
   ============================================ */

.catalog-main {
  flex: 1;
  min-width: 0;
}

/* ---- Toolbar ---- */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-xl);
  padding: var(--space-md) var(--space-lg);
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xs);
  flex-wrap: wrap;
  gap: var(--space-md);
}

.result-count {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-weight: var(--weight-medium);
}

.count-number {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  color: var(--color-primary);
  font-size: var(--font-size-lg);
  margin-right: var(--space-xs);
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

/* Sort dropdown */
.sort-wrapper {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.sort-label {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-weight: var(--weight-medium);
}

.sort-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.sort-select {
  appearance: none;
  -webkit-appearance: none;
  padding: 8px 36px 8px 16px;
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
  background: var(--color-surface-alt);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.sort-select:hover,
.sort-select:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px var(--color-primary-50);
}

.sort-chevron {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: var(--color-text-tertiary);
}

/* View toggle */
.view-toggle {
  display: flex;
  background: var(--color-surface-alt);
  border-radius: var(--radius-full);
  padding: 4px;
  gap: 2px;
}

.view-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 32px;
  background: transparent;
  border: none;
  border-radius: var(--radius-full);
  color: var(--color-text-tertiary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.view-btn:hover {
  color: var(--color-text-primary);
}

.view-btn.active {
  background: var(--color-surface);
  color: var(--color-primary);
  box-shadow: var(--shadow-xs);
}

/* ============================================
   PRODUCT GRID
   ============================================ */

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xl);
}

.product-grid.list {
  grid-template-columns: 1fr;
}

.product-grid.list .product-card {
  display: flex;
  gap: var(--space-lg);
}

.product-grid.list .product-image-wrap {
  width: 220px;
  flex-shrink: 0;
}

.product-grid.list .product-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: var(--space-lg) var(--space-xl);
}

.product-grid.suggested {
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
}

/* Product Card */
.product-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-xs);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  position: relative;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

/* Product image */
.product-image-wrap {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4/3;
  background: var(--color-surface-alt);
}

.product-image-link {
  display: block;
  width: 100%;
  height: 100%;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.product-card:hover .product-image {
  transform: scale(1.06);
}

/* Series tag (top-left color indicator) */
.series-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  border: 2px solid var(--color-surface);
  box-shadow: var(--shadow-xs);
  z-index: 2;
}

/* Product badges */
.product-badges {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  gap: 6px;
  z-index: 2;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-semibold);
  border-radius: var(--radius-full);
  letter-spacing: 0.02em;
}

.badge-new {
  background: var(--color-mint);
  color: #388e3c;
}

.badge-sale {
  background: var(--color-blush);
  color: #d32f2f;
}

/* Hover overlay */
.product-hover {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(45, 45, 45, 0.55) 0%,
    transparent 50%
  );
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: var(--space-md);
  opacity: 0;
  transition: opacity var(--transition-base);
  z-index: 3;
  pointer-events: none;
}

.product-card:hover .product-hover {
  opacity: 1;
}

.add-to-cart-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  width: 100%;
  padding: var(--space-sm) var(--space-md);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-inverse);
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  transform: translateY(20px);
  opacity: 0;
  transition: all var(--transition-base);
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.4);
  pointer-events: auto;
}

.product-card:hover .add-to-cart-slide {
  transform: translateY(0);
  opacity: 1;
}

.add-to-cart-slide:hover {
  background: var(--color-primary-hover);
  box-shadow: 0 6px 20px rgba(245, 166, 35, 0.5);
}

/* Product body */
.product-body {
  padding: var(--space-md) var(--space-lg) var(--space-lg);
}

.product-category {
  display: inline-block;
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-medium);
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: var(--space-xs);
}

.product-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  margin: 0 0 var(--space-sm);
  line-height: var(--line-height-tight);
}

.product-name a {
  text-decoration: none;
  color: inherit;
  transition: color var(--transition-fast);
}

.product-name a:hover {
  color: var(--color-primary);
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.product-pricing {
  display: flex;
  align-items: baseline;
  gap: var(--space-xs);
}

.product-price {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: var(--weight-bold);
  color: var(--color-primary);
}

.product-original-price {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  text-decoration: line-through;
}

/* Rating stars */
.product-rating {
  display: flex;
  align-items: center;
  gap: 2px;
}

.star {
  font-size: var(--font-size-sm);
  color: var(--color-border);
  line-height: 1;
}

.star.filled {
  color: var(--color-primary);
}

.review-count {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  margin-left: var(--space-xs);
}

/* Suggested products mini-grid */
.suggested-products {
  margin-top: var(--space-2xl);
}

.suggested-products h4 {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-lg);
  text-align: center;
}

.suggested-products .product-card {
  box-shadow: var(--shadow-xs);
}

.suggested-products .product-name {
  font-size: var(--font-size-sm);
  padding: 0 var(--space-sm);
}

.suggested-products .product-price {
  font-size: var(--font-size-base);
  padding: 0 var(--space-sm) var(--space-sm);
}

.suggested-products .product-image {
  aspect-ratio: 1;
}

/* ============================================
   NO RESULTS
   ============================================ */

.no-results {
  text-align: center;
  padding: var(--space-4xl) var(--space-lg);
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xs);
}

.no-results-icon {
  color: var(--color-primary);
  margin-bottom: var(--space-lg);
  display: flex;
  justify-content: center;
  opacity: 0.5;
}

.no-results h3 {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
}

.no-results p {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-xl);
}

.clear-search-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-sm) var(--space-2xl);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-inverse);
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.3);
  transition: all var(--transition-base);
}

.clear-search-btn:hover {
  background: var(--color-primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 166, 35, 0.4);
  color: var(--color-text-inverse);
}

/* ============================================
   LOAD MORE
   ============================================ */

.load-more {
  text-align: center;
  margin-top: var(--space-2xl);
}

.load-more-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-md) var(--space-3xl);
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  background: var(--color-surface);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  box-shadow: var(--shadow-xs);
  transition: all var(--transition-base);
}

.load-more-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.load-more-btn svg {
  transition: transform var(--transition-fast);
}

.load-more-btn:hover svg {
  transform: translateY(2px);
}

/* ============================================
   QUICK VIEW MODAL
   ============================================ */

.quick-view-modal {
  position: fixed;
  inset: 0;
  background: rgba(45, 45, 45, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal, 300);
  padding: var(--space-lg);
  animation: fadeIn 0.25s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  position: relative;
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  animation: slideUp 0.35s var(--ease-smooth);
}

@keyframes slideUp {
  from {
    transform: translateY(24px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-close {
  position: absolute;
  top: var(--space-md);
  right: var(--space-md);
  width: 40px;
  height: 40px;
  background: var(--color-surface);
  border: none;
  border-radius: var(--radius-full);
  color: var(--color-text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-fast);
}

.modal-close:hover {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  transform: rotate(90deg);
}

.quick-view-content {
  display: flex;
}

.quick-view-image {
  width: 50%;
  aspect-ratio: 1;
  background: var(--color-surface-alt);
}

.quick-view-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.quick-view-info {
  width: 50%;
  padding: var(--space-3xl);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.quick-view-category {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  font-weight: var(--weight-medium);
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.quick-view-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--weight-bold);
  color: var(--color-text-primary);
  margin: var(--space-sm) 0;
}

.quick-view-price {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--weight-bold);
  color: var(--color-primary);
  margin: var(--space-sm) 0;
}

.quick-view-description {
  font-family: var(--font-body);
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin: var(--space-md) 0;
}

.quick-view-specs {
  display: flex;
  gap: var(--space-lg);
  margin: var(--space-md) 0;
}

.spec {
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}

.quick-view-actions {
  display: flex;
  gap: var(--space-md);
  margin-top: var(--space-xl);
}

.add-to-cart-btn {
  flex: 1;
  padding: var(--space-sm) var(--space-xl);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-inverse);
  background: var(--color-primary);
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(245, 166, 35, 0.3);
  transition: all var(--transition-base);
}

.add-to-cart-btn:hover {
  background: var(--color-primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 166, 35, 0.4);
}

.view-details-btn {
  flex: 1;
  padding: var(--space-sm) var(--space-xl);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-primary);
  background: var(--color-surface);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  transition: all var(--transition-base);
}

.view-details-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

/* ============================================
   RESPONSIVE DESIGN
   ============================================ */

/* Tablet: 3 columns */
@media (max-width: 1200px) {
  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .product-grid.suggested {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Mobile: sidebar becomes drawer */
@media (max-width: 1024px) {
  .catalog-body {
    flex-direction: column;
  }

  .mobile-filter-btn {
    display: inline-flex;
  }

  .filter-sidebar {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 320px;
    max-width: 88vw;
    height: 100vh;
    border-radius: 0;
    padding: var(--space-xl);
    transform: translateX(100%);
    transition: transform var(--transition-base);
    z-index: 1000;
    box-shadow: var(--shadow-xl);
    overflow-y: auto;
  }

  .filter-sidebar.mobile-open {
    transform: translateX(0);
  }

  .sidebar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--space-xl);
    padding-bottom: var(--space-md);
    border-bottom: 1px solid var(--color-border-light);
  }

  .sidebar-heading {
    font-family: var(--font-heading);
    font-size: var(--font-size-xl);
    font-weight: var(--weight-bold);
    color: var(--color-text-primary);
    margin: 0;
  }

  .sidebar-close {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--color-surface-alt);
    border: none;
    border-radius: var(--radius-full);
    color: var(--color-text-primary);
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .sidebar-close:hover {
    background: var(--color-primary);
    color: var(--color-text-inverse);
  }

  .filter-backdrop {
    display: block;
  }
}

/* Mobile small: 2 columns */
@media (max-width: 768px) {
  .catalog {
    padding: var(--space-xl) 0;
  }

  .catalog-header {
    margin-bottom: var(--space-xl);
  }

  .page-title {
    font-size: var(--font-size-3xl);
  }

  .page-subtitle {
    font-size: var(--font-size-sm);
  }

  .toolbar {
    flex-direction: column;
    align-items: stretch;
    padding: var(--space-md);
  }

  .toolbar-actions {
    justify-content: space-between;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-md);
  }

  .product-grid.suggested {
    grid-template-columns: repeat(2, 1fr);
  }

  .product-grid.list .product-card {
    flex-direction: column;
  }

  .product-grid.list .product-image-wrap {
    width: 100%;
  }

  .quick-view-content {
    flex-direction: column;
  }

  .quick-view-image,
  .quick-view-info {
    width: 100%;
  }

  .quick-view-image {
    aspect-ratio: 4/3;
  }

  .quick-view-info {
    padding: var(--space-xl);
  }

  .quick-view-actions {
    flex-direction: column;
  }
}

/* Very small: 1 column */
@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }

  .product-grid.suggested {
    grid-template-columns: 1fr;
  }

  .color-swatches {
    grid-template-columns: repeat(4, 1fr);
  }

  .sort-wrapper {
    flex: 1;
  }

  .sort-select {
    flex: 1;
  }
}

/* ============================================
   DARK MODE SUPPORT
   ============================================ */

@media (prefers-color-scheme: dark) {
  .catalog {
    background: #1a1a1a;
  }

  .page-title {
    color: #f5f5f5;
  }

  .page-subtitle {
    color: #aaa;
  }

  .filter-sidebar {
    background: #242424;
  }

  .filter-section {
    border-bottom-color: #333;
  }

  .filter-section-title {
    color: #f5f5f5;
  }

  .filter-chip {
    color: #ccc;
    background: #2a2a2a;
  }

  .filter-chip:hover {
    background: #333;
    color: var(--color-primary);
  }

  .filter-chip.active {
    background: rgba(245, 166, 35, 0.15);
    border-color: var(--color-primary);
    color: var(--color-primary);
  }

  .color-swatch {
    border-color: #444;
  }

  .filter-backdrop {
    background: rgba(0, 0, 0, 0.6);
  }

  .toolbar {
    background: #242424;
  }

  .result-count {
    color: #aaa;
  }

  .sort-label {
    color: #aaa;
  }

  .sort-select {
    background: #2a2a2a;
    color: #f5f5f5;
    border-color: #444;
  }

  .sort-select:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(245, 166, 35, 0.2);
  }

  .view-toggle {
    background: #2a2a2a;
  }

  .view-btn {
    color: #888;
  }

  .view-btn.active {
    background: #333;
    color: var(--color-primary);
  }

  .product-card {
    background: #242424;
  }

  .product-image {
    background: #2a2a2a;
  }

  .product-name {
    color: #f5f5f5;
  }

  .product-price {
    color: var(--color-primary);
  }

  .product-category {
    color: #888;
  }

  .star {
    color: #444;
  }

  .no-results {
    background: #242424;
  }

  .no-results h3 {
    color: #f5f5f5;
  }

  .no-results p {
    color: #aaa;
  }

  .quick-view-modal {
    background: rgba(0, 0, 0, 0.8);
  }

  .modal-content {
    background: #242424;
  }

  .quick-view-name,
  .quick-view-price {
    color: #f5f5f5;
  }

  .quick-view-description,
  .quick-view-category {
    color: #aaa;
  }

  .view-details-btn {
    background: #2a2a2a;
    border-color: #444;
    color: #f5f5f5;
  }

  .view-details-btn:hover {
    background: #333;
    border-color: var(--color-primary);
    color: var(--color-primary);
  }

  .load-more-btn {
    background: #2a2a2a;
    border-color: #444;
    color: #f5f5f5;
  }

  .load-more-btn:hover {
    background: #333;
    border-color: var(--color-primary);
    color: var(--color-primary);
  }

  .mobile-filter-btn {
    background: #242424;
    border-color: #444;
    color: #f5f5f5;
  }

  .mobile-filter-btn:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
}
</style>