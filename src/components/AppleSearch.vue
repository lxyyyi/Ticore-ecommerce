<template>
  <!-- 苹果风格全屏搜索组件 -->
  <div class="apple-search">
    <!-- 搜索触发按钮 -->
    <button class="search-trigger" @click="openSearch" aria-label="Open search">
      <svg class="search-icon" viewBox="0 0 24 24" width="20" height="20">
        <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
      </svg>
    </button>

    <!-- 全屏搜索遮罩层 -->
    <transition name="search-overlay">
      <div 
        v-if="isOpen" 
        class="search-overlay"
        @click="closeSearch"
      >
        <!-- 搜索容器 -->
        <div class="search-container" @click.stop>
          <!-- 搜索头部 -->
          <div class="search-header">
            <!-- Logo区域 -->
            <div class="search-logo">
              <slot name="logo">
                <span class="logo-text">TICORE</span>
              </slot>
            </div>
            
            <!-- 搜索输入框区域 -->
            <div class="search-input-wrapper">
              <div class="search-input-container">
                <svg class="input-search-icon" viewBox="0 0 24 24" width="20" height="20">
                  <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
                <input
                  ref="searchInput"
                  v-model="searchQuery"
                  type="text"
                  class="search-input"
                  placeholder="Search ticore.com"
                  @keyup.enter="handleSearch"
                  @input="handleInput"
                />
                <!-- 清空按钮 -->
                <button 
                  v-if="searchQuery" 
                  class="clear-btn"
                  @click="clearSearch"
                  aria-label="Clear search"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16">
                    <path fill="currentColor" d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/>
                  </svg>
                </button>
              </div>
            </div>
            
            <!-- 关闭按钮 -->
            <button class="close-btn" @click="closeSearch" aria-label="Close search">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>

          <!-- 搜索内容区域 -->
          <div class="search-content">
            <!-- 搜索结果数量 -->
            <div v-if="searchQuery && resultCount > 0" class="result-count">
              {{ resultCount }} results for "{{ searchQuery }}"
            </div>
            
            <!-- 搜索历史 -->
            <div v-if="searchHistory.length > 0 && !searchQuery" class="search-section">
              <div class="section-header">
                <h3 class="section-title">Recent Searches</h3>
                <button class="clear-history-btn" @click="clearSearchHistory" aria-label="Clear search history">
                  Clear
                </button>
              </div>
              <ul class="search-list">
                <li 
                  v-for="(item, index) in searchHistory" 
                  :key="item.id"
                  class="search-item"
                  :class="{ selected: selectedIndex === index }"
                  @click="selectHistoryItem(item)"
                >
                  <svg class="item-icon" viewBox="0 0 24 24" width="16" height="16">
                    <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.25 13.44l-5.5 5.5-2.5-2.5 5.5-5.5 2.5 2.5z"/>
                  </svg>
                  <span class="item-text">{{ item.text }}</span>
                  <span class="item-time">{{ formatTime(item.timestamp) }}</span>
                </li>
              </ul>
            </div>
            
            <!-- 热门搜索 -->
            <div v-if="trendingSearches.length > 0 && !searchQuery" class="search-section">
              <h3 class="section-title">Trending</h3>
              <ul class="search-list">
                <li 
                  v-for="(trend, index) in trendingSearches" 
                  :key="trend.id"
                  class="search-item"
                  @click="selectTrendingItem(trend)"
                >
                  <span class="trend-number">{{ index + 1 }}</span>
                  <span class="item-text">{{ trend.text }}</span>
                  <span class="trend-count">{{ trend.count }} searches</span>
                </li>
              </ul>
            </div>
            
            <!-- 搜索建议 -->
            <div v-if="searchSuggestions.length > 0" class="search-section">
              <h3 class="section-title">Suggestions</h3>
              <ul class="search-list">
                <li 
                  v-for="(suggestion, index) in searchSuggestions" 
                  :key="suggestion.id"
                  class="search-item"
                  :class="{ selected: selectedIndex === filteredLinks.length + index }"
                  @click="selectSuggestion(suggestion)"
                >
                  <svg class="item-icon" viewBox="0 0 24 24" width="16" height="16">
                    <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  </svg>
                  <span class="item-text">{{ suggestion.text }}</span>
                  <span v-if="suggestion.type === 'trending'" class="trend-badge">Trending</span>
                </li>
              </ul>
            </div>
            
            <!-- 快速链接 -->
            <div v-if="filteredLinks.length > 0" class="search-section">
              <h3 class="section-title">Quick Links</h3>
              <ul class="search-list">
                <li 
                  v-for="(link, index) in filteredLinks" 
                  :key="link.id"
                  class="search-item"
                  :class="{ selected: selectedIndex === index }"
                  @click="navigateToLink(link)"
                >
                  <svg class="item-icon" viewBox="0 0 24 24" width="16" height="16">
                    <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  </svg>
                  <span class="item-text" v-html="highlightText(link.text)"></span>
                  <svg class="item-arrow" viewBox="0 0 24 24" width="16" height="16">
                    <path fill="currentColor" d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                  </svg>
                </li>
              </ul>
            </div>

            <!-- 无结果提示 -->
            <div v-if="searchStatus === 'no-results'" class="no-results">
              <div class="no-results-icon">
                <svg viewBox="0 0 24 24" width="48" height="48">
                  <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
              </div>
              <h3 class="no-results-title">No results found</h3>
              <p class="no-results-message">Try different keywords or check for typos</p>
              <button class="reset-search-btn" @click="clearSearch">Reset Search</button>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
/**
 * 苹果官网风格全屏搜索组件
 * 
 * 功能特性：
 * 1. 全屏遮罩展开/收起动画
 * 2. 错落入场动效
 * 3. 实时联想过滤（300ms防抖）
 * 4. 关键词高亮显示
 * 5. 回车搜索功能
 */
export default {
  name: 'AppleSearch',
  
  data() {
    return {
      // 搜索框开关状态
      isOpen: false,
      // 搜索关键词
      searchQuery: '',
      // 防抖定时器
      debounceTimer: null,
      // 快速链接数据
      quickLinks: [
        { id: 1, text: 'Mediterranean Collection', url: '/catalog?series=mediterranean' },
        { id: 2, text: 'Ashstone Collection', url: '/catalog?series=ashstone' },
        { id: 3, text: 'Wine Chillers', url: '/catalog?category=wine-chiller' },
        { id: 4, text: 'Water Bottles', url: '/catalog?category=bottle' },
        { id: 5, text: 'Tumblers', url: '/catalog?category=tumbler' },
        { id: 6, text: 'New Arrivals', url: '/catalog?sort=newest' },
        { id: 7, text: 'Best Sellers', url: '/catalog?sort=popular' },
        { id: 8, text: 'On Sale', url: '/catalog?filter=sale' },
        { id: 9, text: 'My Account', url: '/account' },
        { id: 10, text: 'Order History', url: '/account/orders' },
        { id: 11, text: 'Shopping Cart', url: '/cart' },
        { id: 12, text: 'Contact Us', url: '/contact' }
      ],
      // 过滤后的链接
      filteredLinks: [],
      // 搜索历史
      searchHistory: [],
      // 热门搜索
      trendingSearches: [
        { id: 1, text: 'Wine Chiller', count: 120 },
        { id: 2, text: 'Water Bottle', count: 98 },
        { id: 3, text: 'Mediterranean', count: 85 },
        { id: 4, text: 'Ashstone', count: 76 },
        { id: 5, text: 'Tumbler', count: 65 }
      ],
      // 搜索建议
      searchSuggestions: [],
      // 搜索状态
      searchStatus: 'idle', // idle, searching, no-results
      // 选中的索引
      selectedIndex: -1,
      // 搜索结果数量
      resultCount: 0
    }
  },

  mounted() {
    // 初始化显示所有链接
    this.filteredLinks = [...this.quickLinks]
    // 加载搜索历史
    this.loadSearchHistory()
    // 添加键盘事件监听
    document.addEventListener('keydown', this.handleKeydown)
  },

  beforeUnmount() {
    // 移除键盘事件监听
    document.removeEventListener('keydown', this.handleKeydown)
    // 清除防抖定时器
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer)
    }
  },

  methods: {
    /**
     * 打开搜索框
     * 触发全屏遮罩展开动画
     */
    openSearch() {
      this.isOpen = true
      this.searchQuery = ''
      this.filteredLinks = [...this.quickLinks]
      
      // 聚焦输入框
      this.$nextTick(() => {
        if (this.$refs.searchInput) {
          this.$refs.searchInput.focus()
        }
      })
      
      // 禁止背景滚动
      document.body.style.overflow = 'hidden'
    },

    /**
     * 关闭搜索框
     * 触发收起动画
     */
    closeSearch() {
      this.isOpen = false
      this.searchQuery = ''
      
      // 恢复背景滚动
      document.body.style.overflow = ''
    },

    /**
     * 清空搜索内容
     */
    clearSearch() {
      this.searchQuery = ''
      this.filteredLinks = [...this.quickLinks]
      this.$refs.searchInput.focus()
    },

    /**
     * 处理输入事件（带防抖）
     * 延迟300ms执行过滤，避免频繁渲染
     */
    handleInput() {
      // 清除之前的定时器
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer)
      }
      
      // 设置新的防抖定时器
      this.debounceTimer = setTimeout(() => {
        this.filterLinks()
      }, 300)
    },

    /**
     * 过滤快速链接
     * 根据搜索关键词匹配链接文本
     */
    filterLinks() {
      const query = this.searchQuery.toLowerCase().trim()
      
      this.searchStatus = 'searching'
      
      if (!query) {
        // 空搜索时显示所有链接
        this.filteredLinks = [...this.quickLinks]
        this.searchSuggestions = []
        this.searchStatus = 'idle'
        this.selectedIndex = -1
      } else {
        // 过滤匹配的链接
        this.filteredLinks = this.quickLinks.filter(link =>
          link.text.toLowerCase().includes(query)
        )
        
        // 生成搜索建议
        this.generateSearchSuggestions(query)
        
        // 更新搜索状态
        this.searchStatus = this.filteredLinks.length === 0 && this.searchSuggestions.length === 0 ? 'no-results' : 'searching'
        
        // 重置选中索引
        this.selectedIndex = -1
      }
      
      // 更新结果数量
      this.resultCount = this.filteredLinks.length + this.searchSuggestions.length
    },
    
    /**
     * 生成搜索建议
     * @param {string} query - 搜索关键词
     */
    generateSearchSuggestions(query) {
      // 从快速链接和热门搜索中生成建议
      const suggestions = []
      
      // 从热门搜索中获取建议
      this.trendingSearches.forEach(trend => {
        if (trend.text.toLowerCase().includes(query)) {
          suggestions.push({
            id: `trend-${trend.id}`,
            text: trend.text,
            type: 'trending',
            count: trend.count
          })
        }
      })
      
      // 从搜索历史中获取建议
      this.searchHistory.forEach(history => {
        if (history.text.toLowerCase().includes(query)) {
          suggestions.push({
            id: `history-${history.id}`,
            text: history.text,
            type: 'history'
          })
        }
      })
      
      // 限制建议数量
      this.searchSuggestions = suggestions.slice(0, 5)
    },
    
    /**
     * 加载搜索历史
     */
    loadSearchHistory() {
      try {
        const history = localStorage.getItem('searchHistory')
        if (history) {
          this.searchHistory = JSON.parse(history)
        }
      } catch (error) {
        console.error('Error loading search history:', error)
        this.searchHistory = []
      }
    },
    
    /**
     * 保存搜索历史
     * @param {string} query - 搜索关键词
     */
    saveSearchHistory(query) {
      if (!query.trim()) return
      
      // 移除重复项
      this.searchHistory = this.searchHistory.filter(item => item.text !== query)
      
      // 添加到历史记录开头
      this.searchHistory.unshift({
        id: Date.now(),
        text: query,
        timestamp: new Date().toISOString()
      })
      
      // 限制历史记录数量
      this.searchHistory = this.searchHistory.slice(0, 10)
      
      // 保存到localStorage
      try {
        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory))
      } catch (error) {
        console.error('Error saving search history:', error)
      }
    },
    
    /**
     * 清除搜索历史
     */
    clearSearchHistory() {
      this.searchHistory = []
      try {
        localStorage.removeItem('searchHistory')
      } catch (error) {
        console.error('Error clearing search history:', error)
      }
    },
    
    /**
     * 处理键盘导航
     * @param {KeyboardEvent} e - 键盘事件
     */
    handleKeydown(e) {
      if (!this.isOpen) return
      
      switch (e.key) {
        case 'Escape':
          this.closeSearch()
          break
        case 'ArrowDown':
          e.preventDefault()
          this.navigateDown()
          break
        case 'ArrowUp':
          e.preventDefault()
          this.navigateUp()
          break
        case 'Enter':
          this.handleEnterKey()
          break
      }
    },
    
    /**
     * 向下导航
     */
    navigateDown() {
      const totalItems = this.filteredLinks.length + this.searchSuggestions.length
      if (totalItems === 0) return
      
      this.selectedIndex = (this.selectedIndex + 1) % totalItems
      this.scrollToSelected()
    },
    
    /**
     * 向上导航
     */
    navigateUp() {
      const totalItems = this.filteredLinks.length + this.searchSuggestions.length
      if (totalItems === 0) return
      
      this.selectedIndex = this.selectedIndex <= 0 ? totalItems - 1 : this.selectedIndex - 1
      this.scrollToSelected()
    },
    
    /**
     * 处理回车键
     */
    handleEnterKey() {
      if (this.selectedIndex >= 0) {
        // 处理选中项
        const totalLinks = this.filteredLinks.length
        if (this.selectedIndex < totalLinks) {
          // 选中的是快速链接
          this.navigateToLink(this.filteredLinks[this.selectedIndex])
        } else {
          // 选中的是搜索建议
          const suggestionIndex = this.selectedIndex - totalLinks
          const suggestion = this.searchSuggestions[suggestionIndex]
          if (suggestion) {
            this.searchQuery = suggestion.text
            this.handleSearch()
          }
        }
      } else {
        // 没有选中项，执行搜索
        this.handleSearch()
      }
    },
    
    /**
     * 滚动到选中项
     */
    scrollToSelected() {
      this.$nextTick(() => {
        const selectedElement = document.querySelector('.search-item.selected')
        if (selectedElement) {
          selectedElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      })
    },
    
    /**
     * 选择搜索历史项
     * @param {Object} item - 历史项
     */
    selectHistoryItem(item) {
      this.searchQuery = item.text
      this.handleSearch()
    },
    
    /**
     * 选择热门搜索项
     * @param {Object} trend - 热门搜索项
     */
    selectTrendingItem(trend) {
      this.searchQuery = trend.text
      this.handleSearch()
    },
    
    /**
     * 选择搜索建议
     * @param {Object} suggestion - 搜索建议
     */
    selectSuggestion(suggestion) {
      this.searchQuery = suggestion.text
      this.handleSearch()
    },
    
    /**
     * 格式化时间
     * @param {string} timestamp - 时间戳
     * @returns {string} - 格式化后的时间
     */
    formatTime(timestamp) {
      const date = new Date(timestamp)
      const now = new Date()
      const diff = now - date
      const minutes = Math.floor(diff / 60000)
      const hours = Math.floor(diff / 3600000)
      const days = Math.floor(diff / 86400000)
      
      if (minutes < 60) {
        return `${minutes}m ago`
      } else if (hours < 24) {
        return `${hours}h ago`
      } else if (days < 7) {
        return `${days}d ago`
      } else {
        return date.toLocaleDateString()
      }
    },

    /**
     * 高亮匹配的关键词
     * @param {string} text - 原始文本
     * @returns {string} - 带高亮的HTML
     */
    highlightText(text) {
      const query = this.searchQuery.trim()
      
      if (!query) {
        return text
      }
      
      // 创建正则表达式（忽略大小写）
      const regex = new RegExp(`(${this.escapeRegex(query)})`, 'gi')
      
      // 替换匹配内容为高亮span
      return text.replace(regex, '<span class="highlight">$1</span>')
    },

    /**
     * 转义正则表达式特殊字符
     * @param {string} string - 需要转义的字符串
     * @returns {string} - 转义后的字符串
     */
    escapeRegex(string) {
      return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    },

    /**
     * 处理回车搜索
     */
    handleSearch() {
      const query = this.searchQuery.trim()
      
      if (query) {
        // 保存搜索历史
        this.saveSearchHistory(query)
        
        // 执行搜索跳转
        this.$router.push({
          path: '/catalog',
          query: { search: query }
        })
        
        // 关闭搜索框
        this.closeSearch()
        
        // 触发搜索事件（供父组件监听）
        this.$emit('search', query)
      }
    },

    /**
     * 点击快速链接跳转
     * @param {Object} link - 链接对象
     */
    navigateToLink(link) {
      this.$router.push(link.url)
      this.closeSearch()
    },

    /**
     * 键盘事件处理
     * ESC键关闭搜索框
     */
    handleKeydown(e) {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeSearch()
      }
    }
  }
}
</script>

<style scoped>
/* ==================== 基础样式 ==================== */

/* 搜索触发按钮 */
.search-trigger {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: #333;
  transition: opacity 0.3s;
}

.search-trigger:hover {
  opacity: 0.7;
}

.search-icon {
  display: block;
}

/* ==================== 全屏搜索遮罩层 ==================== */

.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  z-index: 9999;
  overflow-y: auto;
}

/* 遮罩层展开/收起动画 */
.search-overlay-enter-active,
.search-overlay-leave-active {
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.search-overlay-enter-from,
.search-overlay-leave-to {
  opacity: 0;
}

/* ==================== 搜索容器 ==================== */

.search-container {
  max-width: 680px;
  margin: 0 auto;
  padding: 0 20px;
  min-height: 100vh;
}

/* ==================== 搜索头部 ==================== */

.search-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

/* Logo区域 */
.search-logo {
  flex-shrink: 0;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  letter-spacing: -0.5px;
}

/* 搜索输入框区域 */
.search-input-wrapper {
  flex: 1;
}

.search-input-container {
  position: relative;
  display: flex;
  align-items: center;
  background: rgba(118, 118, 128, 0.12);
  border-radius: 10px;
  padding: 0 12px;
  transition: background 0.3s;
}

.search-input-container:focus-within {
  background: rgba(118, 118, 128, 0.2);
}

.input-search-icon {
  color: #8e8e93;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  padding: 12px 10px;
  font-size: 17px;
  color: #1d1d1f;
  outline: none;
}

.search-input::placeholder {
  color: #8e8e93;
}

/* 清空按钮 */
.clear-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #8e8e93;
  border-radius: 50%;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clear-btn:hover {
  background: rgba(0, 0, 0, 0.1);
  color: #333;
}

/* 关闭按钮 */
.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: #333;
  border-radius: 50%;
  transition: all 0.2s;
  flex-shrink: 0;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.1);
}

/* ==================== 搜索内容区域 ==================== */

.search-content {
  padding: 30px 0;
}

/* 搜索结果数量 */
.result-count {
  font-size: 14px;
  color: #6e6e73;
  margin-bottom: 20px;
  padding-left: 8px;
}

/* 搜索区域 */
.search-section {
  margin-bottom: 30px;
}

/* 区域头部 */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

/* 区域标题 */
.section-title {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6e6e73;
  margin: 0 0 12px;
  padding-left: 8px;
}

/* 清除历史按钮 */
.clear-history-btn {
  background: none;
  border: none;
  color: #0071e3;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.2s;
}

.clear-history-btn:hover {
  background: rgba(0, 113, 227, 0.1);
}

/* 搜索列表 */
.search-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* 搜索项 */
.search-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 8px;
  color: #1d1d1f;
  border-radius: 8px;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  opacity: 0;
  transform: translateY(10px);
  animation: searchItemFadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

/* 搜索项动画 */
@keyframes searchItemFadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.search-item:hover {
  background: rgba(0, 0, 0, 0.04);
}

/* 选中状态 */
.search-item.selected {
  background: rgba(0, 113, 227, 0.1);
  color: #0071e3;
}

/* 项图标 */
.item-icon {
  color: #8e8e93;
  flex-shrink: 0;
  transition: color 0.2s;
}

.search-item.selected .item-icon {
  color: #0071e3;
}

/* 项文本 */
.item-text {
  flex: 1;
  font-size: 16px;
  line-height: 1.4;
}

/* 项时间 */
.item-time {
  font-size: 12px;
  color: #8e8e93;
  flex-shrink: 0;
}

/* 项箭头 */
.item-arrow {
  color: #c7c7cc;
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s;
  flex-shrink: 0;
}

.search-item:hover .item-arrow {
  opacity: 1;
  transform: translateX(0);
}

/* 热门搜索排名 */
.trend-number {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #f5f5f7;
  color: #6e6e73;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* 热门搜索数量 */
.trend-count {
  font-size: 12px;
  color: #8e8e93;
  flex-shrink: 0;
}

/* 热门徽章 */
.trend-badge {
  font-size: 12px;
  color: #ff9500;
  font-weight: 600;
  background: rgba(255, 149, 0, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
  flex-shrink: 0;
}

/* 关键词高亮样式 */
:deep(.highlight) {
  color: #0071e3;
  font-weight: 600;
}

/* ==================== 无结果提示 ==================== */

.no-results {
  text-align: center;
  padding: 80px 20px;
  color: #6e6e73;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.no-results-icon {
  color: #c7c7cc;
  margin-bottom: 8px;
}

.no-results-title {
  font-size: 18px;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
}

.no-results-message {
  font-size: 16px;
  margin: 0;
  max-width: 400px;
}

.reset-search-btn {
  padding: 10px 24px;
  background: #0071e3;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 8px;
}

.reset-search-btn:hover {
  background: #0066cc;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.3);
}

/* 搜索项进入/离开动画 */
.search-item-enter-active,
.search-item-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.search-item-enter-from,
.search-item-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

/* ==================== 响应式设计 ==================== */

@media (max-width: 768px) {
  .search-header {
    flex-wrap: wrap;
    gap: 12px;
  }
  
  .search-input-wrapper {
    order: 3;
    width: 100%;
  }
  
  .logo-text {
    font-size: 1.2rem;
  }
  
  .search-input {
    font-size: 16px;
  }
  
  .link-text {
    font-size: 16px;
  }
}

/* ==================== 深色模式支持 ==================== */

@media (prefers-color-scheme: dark) {
  .search-overlay {
    background: rgba(30, 30, 30, 0.96);
  }
  
  .search-input-container {
    background: rgba(120, 120, 128, 0.24);
  }
  
  .search-input-container:focus-within {
    background: rgba(120, 120, 128, 0.32);
  }
  
  .search-input {
    color: #f5f5f7;
  }
  
  .logo-text,
  .close-btn,
  .search-trigger {
    color: #f5f5f7;
  }
  
  .quick-link {
    color: #f5f5f7;
  }
  
  .quick-link:hover {
    background: rgba(255, 255, 255, 0.08);
  }
  
  .quick-links-title {
    color: #a1a1a6;
  }
}
</style>