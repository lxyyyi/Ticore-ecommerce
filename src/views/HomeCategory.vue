<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero-content">
        <h1>Home Collection</h1>
        <p>Elevate your home decor with our elegant and functional drinkware collection.</p>
      </div>
    </section>
    
    <section class="products">
      <div class="container">
        <h2 class="section-title">Home Essentials</h2>
        <div class="product-grid">
          <div class="product-card" v-for="product in homeProducts" :key="product.id">
            <router-link :to="`/product/${product.id}`">
              <img :src="product.image" :alt="product.name" class="product-image" loading="lazy">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-price">${{ product.price }} USD</p>
            </router-link>
            <div class="product-actions">
              <button class="add-to-cart" @click.prevent="addToCart(product)">Add to Cart</button>
              <button class="buy-now" @click.prevent="buyNow(product)">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="feature">
      <div class="container">
        <div class="feature-content">
          <div class="feature-image">
            <img src="https://picsum.photos/600/400?random=50" alt="Home Feature" loading="lazy">
          </div>
          <div class="feature-text">
            <h2>Perfect for Your Home</h2>
            <p>Our home collection is designed to complement your home decor while providing functional and stylish drinkware for everyday use. From elegant wine chillers to versatile tumblers, our collection has something for every occasion.</p>
            <ul>
              <li>Elegant designs that match any home decor</li>
              <li>Versatile pieces for everyday use and special occasions</li>
              <li>High-quality materials for durability</li>
              <li>Insulated designs to keep drinks at the perfect temperature</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HomeCategory',
  data() {
    return {
      homeProducts: []
    }
  },
  mounted() {
    this.loadHomeProducts()
  },
  methods: {
    async loadHomeProducts() {
      try {
        const response = await fetch('http://localhost:5000/api/products?category=tumbler')
        const data = await response.json()
        this.homeProducts = data
      } catch (error) {
        console.error('Error loading home products:', error)
        // 使用本地数据作为备份
        this.homeProducts = [
          {
            id: 4,
            name: '10OZ MEDITERRANEAN STYLE TUMBLER',
            price: 19.99,
            image: 'https://picsum.photos/400/400?random=23',
            series: 'mediterranean',
            capacity: '10oz',
            category: 'tumbler'
          },
          {
            id: 7,
            name: '16OZ ASHSTONE TUMBLER',
            price: 23.99,
            image: 'https://picsum.photos/400/400?random=26',
            series: 'ashstone',
            capacity: '16oz',
            category: 'tumbler'
          },
          {
            id: 8,
            name: '10OZ ASHSTONE TUMBLER',
            price: 19.99,
            image: 'https://picsum.photos/400/400?random=27',
            series: 'ashstone',
            capacity: '10oz',
            category: 'tumbler'
          },
          {
            id: 10,
            name: '16OZ BAROQUE STYLE TUMBLER',
            price: 25.99,
            image: 'https://picsum.photos/400/400?random=29',
            series: 'baroque',
            capacity: '16oz',
            category: 'tumbler'
          },
          {
            id: 11,
            name: '6OZ BAROQUE STYLE TUMBLER',
            price: 17.99,
            image: 'https://picsum.photos/400/400?random=30',
            series: 'baroque',
            capacity: '6oz',
            category: 'tumbler'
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
      window.dispatchEvent(new Event('update-cart'))
      
      // 提示用户
      alert('Added to cart!')
    },
    buyNow(product) {
      // 清空购物车，只添加当前商品
      const cart = [{
        ...product,
        quantity: 1
      }]
      
      // 保存到localStorage
      localStorage.setItem('cart', JSON.stringify(cart))
      
      // 触发购物车数量更新
      window.dispatchEvent(new Event('update-cart'))
      
      // 跳转到结算页面
      this.$router.push('/checkout')
    }
  }
}
</script>

<style scoped>
.home-page {
  padding: 60px 0;
}

.hero {
  background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://picsum.photos/1200/600?random=51');
  background-size: cover;
  background-position: center;
  color: white;
  padding: 120px 0;
  text-align: center;
}

.hero-content h1 {
  font-size: 3.5rem;
  margin-bottom: 20px;
  font-weight: 600;
}

.hero-content p {
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto;
}

.products {
  padding: 80px 0;
  background: #f9f9f9;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
}

.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0,0,0,0.1);
}

.product-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.product-name {
  padding: 15px;
  font-size: 1.1rem;
  font-weight: 500;
  color: #333;
  text-decoration: none;
}

.product-price {
  padding: 0 15px 15px;
  color: #666;
  font-weight: 500;
  text-decoration: none;
}

.product-actions {
  display: flex;
  gap: 10px;
}

.add-to-cart {
  flex: 1;
  padding: 12px;
  background: #333;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s;
}

.add-to-cart:hover {
  background: #555;
}

.buy-now {
  flex: 1;
  padding: 12px;
  background: #ff4d4f;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s;
}

.buy-now:hover {
  background: #ff7875;
}

.feature {
  padding: 80px 0;
  background: white;
}

.feature-content {
  display: flex;
  align-items: center;
  gap: 40px;
  flex-wrap: wrap;
}

.feature-text {
  flex: 1;
  min-width: 300px;
}

.feature-text h2 {
  font-size: 2rem;
  margin-bottom: 20px;
  color: #333;
}

.feature-text p {
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 20px;
  color: #666;
}

.feature-text ul {
  list-style: none;
  padding: 0;
}

.feature-text li {
  padding: 8px 0;
  padding-left: 25px;
  position: relative;
  color: #666;
}

.feature-text li:before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #4CAF50;
  font-weight: bold;
}

.feature-image {
  flex: 1;
  min-width: 300px;
}

.feature-image img {
  width: 100%;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .feature-content {
    flex-direction: column;
  }
  
  .feature-text,
  .feature-image {
    flex: 100%;
  }
}
</style>