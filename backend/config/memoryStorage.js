// 内存存储机制，用于在没有数据库的情况下存储数据

// 产品数据
let products = [
  // Summer Cool Series
  {
    id: 1,
    name: 'Striped Star Thermal Flask',
    price: 26.99,
    image: '/images/products/product-1.jpg',
    series: 'summer-cool',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Blue and white vertical stripes with fresh star pattern, comes with carry strap.',
    stock: 100
  },
  {
    id: 2,
    name: 'Fruit Party Straw Cup',
    price: 29.99,
    image: '/images/products/product-2.jpg',
    series: 'summer-cool',
    capacity: '24oz',
    category: 'straw-cup',
    description: 'Strawberry, watermelon and lemon fruit pattern with transparent body for a refreshing summer look.',
    stock: 100
  },

  // Sweet & Cool Series
  {
    id: 3,
    name: 'Hot Girl Large Thermal Flask',
    price: 34.99,
    image: '/images/products/product-3.jpg',
    series: 'sweet-cool',
    capacity: '32oz',
    category: 'large-tumbler',
    description: 'Y2K hot girl style with large capacity design. A must-have for sweet and cool girls.',
    stock: 100
  },
  {
    id: 4,
    name: 'Punk Rivet Thermal Flask',
    price: 28.99,
    image: '/images/products/product-4.jpg',
    series: 'sweet-cool',
    capacity: '20oz',
    category: 'tumbler',
    description: 'Punk style rivets and chain design. Top choice for trendy individualists.',
    stock: 100
  },

  // Girly Dream Series
  {
    id: 5,
    name: 'Ballet Lace Bow Thermal Flask',
    price: 27.99,
    image: '/images/products/product-5.jpg',
    series: 'girly-dream',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Delicate lace trim with large bow. Ballet girl style, romantic and sweet.',
    stock: 100
  },
  {
    id: 6,
    name: 'Cute Bunny Bow Thermal Flask',
    price: 24.99,
    image: '/images/products/product-6.jpg',
    series: 'girly-dream',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Cute bunny pattern with bow detail. A healing cup full of girlish charm.',
    stock: 100
  },

  // Elegant Floral Series
  {
    id: 7,
    name: 'Lily Floral Thermal Flask',
    price: 29.99,
    image: '/images/products/product-7.jpg',
    series: 'elegant-floral',
    capacity: '20oz',
    category: 'tumbler',
    description: 'Elegant lily pattern with refined temperament. The perfect gift for her.',
    stock: 100
  },
  {
    id: 8,
    name: 'Spring Garden Ceramic Mug',
    price: 19.99,
    image: '/images/products/product-8.jpg',
    series: 'elegant-floral',
    capacity: '12oz',
    category: 'mug',
    description: 'Tulips, daisies and roses in a spring garden. Ceramic material, an office essential.',
    stock: 100
  },
  {
    id: 9,
    name: 'Ginkgo Autumn Thermal Flask',
    price: 26.99,
    image: '/images/products/product-9.jpg',
    series: 'elegant-floral',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Golden ginkgo leaf pattern with autumn atmosphere and premium texture.',
    stock: 100
  },

  // Classic Minimalist Series
  {
    id: 10,
    name: 'Classic Polka Dot Flask',
    price: 22.99,
    image: '/images/products/product-10.jpg',
    series: 'classic-minimalist',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Timeless polka dot design. Simple, versatile and always in fashion.',
    stock: 100
  },
  {
    id: 11,
    name: 'Quilted Diamond Pattern Flask',
    price: 25.99,
    image: '/images/products/product-11.jpg',
    series: 'classic-minimalist',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Classic diamond quilted pattern with Chanel-style premium texture.',
    stock: 100
  },

  // Fantasy Theme Series
  {
    id: 12,
    name: 'Starry Night Glow Flask',
    price: 32.99,
    image: '/images/products/product-12.jpg',
    series: 'fantasy-theme',
    capacity: '20oz',
    category: 'tumbler',
    description: 'Glow-in-the-dark star pattern. Romantic starry sky theme that lights up at night.',
    stock: 100
  },
  {
    id: 13,
    name: 'Desert Cactus Thermal Flask',
    price: 24.99,
    image: '/images/products/product-13.jpg',
    series: 'fantasy-theme',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Desert sunset cactus pattern. A healing and warm unique design.',
    stock: 100
  },
  {
    id: 14,
    name: 'Aladdin Magic Thermal Flask',
    price: 30.99,
    image: '/images/products/product-14.jpg',
    series: 'fantasy-theme',
    capacity: '20oz',
    category: 'tumbler',
    description: 'Arabian floral design inspired by One Thousand and One Nights. Mysterious and luxurious.',
    stock: 100
  },

  // Holiday Limited Series
  {
    id: 15,
    name: 'Christmas Fair Isle Bear Flask',
    price: 27.99,
    image: '/images/products/product-15.jpg',
    series: 'holiday-limited',
    capacity: '16oz',
    category: 'tumbler',
    description: 'Fair Isle snowflake and bear pattern. A Christmas holiday limited edition.',
    stock: 100
  },

  // Luxury Premium Series
  {
    id: 16,
    name: 'Pearl Handle Large Flask',
    price: 39.99,
    image: '/images/products/product-16.jpg',
    series: 'luxury-premium',
    capacity: '32oz',
    category: 'large-tumbler',
    description: 'Pearl handle design with elegant and noble luxury texture. An excellent gift choice.',
    stock: 100
  }
];

// 用户数据
// 密码说明：初始存储使用明文，用户首次登录后自动升级为 bcrypt hash
let users = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@ticore.com",
    password: "admin123",
    phone: "1234567890",
    addresses: []
  }
];

// 订单数据
let orders = [];

// 购物车数据
let carts = [];

// 产品相关操作
const productOperations = {
  findAll: (options = {}) => {
    // 支持 Sequelize 风格: findAll({ where: {...}, order: [...], limit: N })
    // 也支持简单调用: findAll({...}) 或 findAll()
    let where = {};
    let order = null;
    let limit = null;
    
    if (options.where || options.order || options.limit) {
      // Sequelize 风格
      where = options.where || {};
      order = options.order;
      limit = options.limit;
    } else {
      // 简单调用: 第一个参数就是 where 条件
      where = options || {};
    }
    
    let filtered = products.filter(product => {
      for (const key in where) {
        if (product[key] !== where[key]) {
          return false;
        }
      }
      return true;
    });
    
    // 处理排序
    if (order && Array.isArray(order)) {
      for (const [field, direction] of order) {
        filtered.sort((a, b) => {
          if (a[field] < b[field]) return direction === 'ASC' ? -1 : 1;
          if (a[field] > b[field]) return direction === 'ASC' ? 1 : -1;
          return 0;
        });
      }
    }
    
    // 处理限制
    if (limit && limit > 0) {
      filtered = filtered.slice(0, limit);
    }
    
    return Promise.resolve(filtered);
  },
  findByPk: (id) => {
    const product = products.find(p => p.id === parseInt(id));
    return Promise.resolve(product || null);
  },
  create: (productData) => {
    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      ...productData
    };
    products.push(newProduct);
    return Promise.resolve(newProduct);
  },
  update: (id, productData) => {
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
      return Promise.resolve(null);
    }
    products[index] = { ...products[index], ...productData };
    return Promise.resolve(products[index]);
  },
  destroy: (id) => {
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
      return Promise.resolve(null);
    }
    const deletedProduct = products.splice(index, 1)[0];
    return Promise.resolve(deletedProduct);
  }
};

// 用户相关操作
const userOperations = {
  findOne: (options = {}) => {
    // 支持 Sequelize 风格: findOne({ where: {...} })
    // 也支持简单调用: findOne({...})
    let where = {};
    if (options.where) {
      where = options.where;
    } else {
      where = options || {};
    }
    
    const user = users.find(user => {
      for (const key in where) {
        if (user[key] !== where[key]) {
          return false;
        }
      }
      return true;
    });
    return Promise.resolve(user || null);
  },
  create: (userData) => {
    const newUser = {
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
      ...userData
    };
    users.push(newUser);
    return Promise.resolve(newUser);
  },
  findByPk: (id) => {
    const user = users.find(u => u.id === parseInt(id));
    return Promise.resolve(user || null);
  },
  update: (id, userData) => {
    const index = users.findIndex(u => u.id === parseInt(id));
    if (index === -1) {
      return Promise.resolve(null);
    }
    users[index] = { ...users[index], ...userData };
    return Promise.resolve(users[index]);
  }
};

// 订单相关操作
const orderOperations = {
  create: (orderData) => {
    const newOrder = {
      id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
      ...orderData,
      created_at: new Date().toISOString()
    };
    orders.push(newOrder);
    return Promise.resolve(newOrder);
  },
  findAll: (options = {}) => {
    // 支持 Sequelize 风格: findAll({ where: {...} })
    // 也支持简单调用: findAll({...})
    let where = {};
    if (options.where) {
      where = options.where;
    } else {
      where = options || {};
    }
    
    return Promise.resolve(orders.filter(order => {
      for (const key in where) {
        if (order[key] !== where[key]) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
  },
  findByPk: (id) => {
    const order = orders.find(o => o.id === parseInt(id));
    return Promise.resolve(order || null);
  },
  update: (id, orderData) => {
    const index = orders.findIndex(o => o.id === parseInt(id));
    if (index === -1) {
      return Promise.resolve(null);
    }
    orders[index] = { ...orders[index], ...orderData };
    return Promise.resolve(orders[index]);
  }
};

// 购物车相关操作
const cartOperations = {
  findOne: (options = {}) => {
    // 支持 Sequelize 风格: findOne({ where: {...} })
    // 也支持简单调用: findOne({...})
    let where = {};
    if (options.where) {
      where = options.where;
    } else {
      where = options || {};
    }
    
    const cart = carts.find(cart => {
      for (const key in where) {
        if (cart[key] !== where[key]) {
          return false;
        }
      }
      return true;
    });
    return Promise.resolve(cart || null);
  },
  create: (cartData) => {
    const newCart = {
      id: carts.length > 0 ? Math.max(...carts.map(c => c.id)) + 1 : 1,
      ...cartData
    };
    carts.push(newCart);
    return Promise.resolve(newCart);
  },
  update: (id, cartData) => {
    const index = carts.findIndex(c => c.id === parseInt(id));
    if (index === -1) {
      return Promise.resolve(null);
    }
    carts[index] = { ...carts[index], ...cartData };
    return Promise.resolve(carts[index]);
  }
};

module.exports = {
  productOperations,
  userOperations,
  orderOperations,
  cartOperations
};
