// 内存存储机制，用于在没有数据库的情况下存储数据

// 产品数据
let products = [
  // 地中海系列
  {
    id: 1,
    name: '50OZ MEDITERRANEAN WINE CHILLER',
    price: 39.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20mediterranean%20style%20retro%20design&image_size=square',
    series: 'mediterranean',
    capacity: '50oz',
    category: 'wine-chiller',
    description: 'Premium stainless steel wine chiller with Mediterranean style design. Keeps your wine at the perfect temperature for hours.',
    stock: 100
  },
  {
    id: 2,
    name: '24OZ MEDITERRANEAN STYLE BOTTLE',
    price: 32.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%20mediterranean%20style%20retro%20design&image_size=square',
    series: 'mediterranean',
    capacity: '24oz',
    category: 'bottle',
    description: 'Stylish Mediterranean style water bottle made of high-quality stainless steel. Perfect for everyday use.',
    stock: 100
  },
  {
    id: 3,
    name: '16OZ MEDITERRANEAN STYLE BOTTLE',
    price: 26.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2016oz%20mediterranean%20style&image_size=square',
    series: 'mediterranean',
    capacity: '16oz',
    category: 'bottle',
    description: 'Compact 16oz Mediterranean style water bottle, ideal for on-the-go use.',
    stock: 100
  },
  {
    id: 4,
    name: '10OZ MEDITERRANEAN STYLE TUMBLER',
    price: 19.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20mediterranean%20style&image_size=square',
    series: 'mediterranean',
    capacity: '10oz',
    category: 'tumbler',
    description: 'Elegant 10oz tumbler with Mediterranean design, perfect for hot or cold drinks.',
    stock: 100
  },
  {
    id: 5,
    name: '6OZ MEDITERRANEAN STYLE TUMBLER',
    price: 17.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20mediterranean%20style&image_size=square',
    series: 'mediterranean',
    capacity: '6oz',
    category: 'tumbler',
    description: 'Mini 6oz tumbler with Mediterranean style, great for espresso or small drinks.',
    stock: 100
  },
  {
    id: 6,
    name: '20OZ MEDITERRANEAN STYLE BOTTLE',
    price: 29.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20mediterranean%20style&image_size=square',
    series: 'mediterranean',
    capacity: '20oz',
    category: 'bottle',
    description: '20oz Mediterranean style water bottle, perfect for daily hydration.',
    stock: 100
  },
  
  // 火山石系列
  {
    id: 7,
    name: '50OZ ASHSTONE WINE CHILLER',
    price: 39.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%20ashstone%20style%20modern%20design&image_size=square',
    series: 'ashstone',
    capacity: '50oz',
    category: 'wine-chiller',
    description: 'Sleek ashstone style wine chiller with modern design. Keeps wine at optimal temperature.',
    stock: 100
  },
  {
    id: 8,
    name: '24OZ ASHSTONE FLIP LID BOTTLE',
    price: 32.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20ashstone%20style%20flip%20lid&image_size=square',
    series: 'ashstone',
    capacity: '24oz',
    category: 'bottle',
    description: '24oz ashstone style water bottle with flip lid for easy drinking.',
    stock: 100
  },
  {
    id: 9,
    name: '16OZ ASHSTONE TUMBLER',
    price: 23.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20ashstone%20style&image_size=square',
    series: 'ashstone',
    capacity: '16oz',
    category: 'tumbler',
    description: '16oz ashstone style tumbler with sleek design, perfect for any occasion.',
    stock: 100
  },
  {
    id: 10,
    name: '10OZ ASHSTONE TUMBLER',
    price: 19.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20ashstone%20style&image_size=square',
    series: 'ashstone',
    capacity: '10oz',
    category: 'tumbler',
    description: '10oz ashstone style tumbler, ideal for hot drinks like coffee or tea.',
    stock: 100
  },
  {
    id: 11,
    name: '20OZ ASHSTONE BOTTLE',
    price: 28.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20ashstone%20style&image_size=square',
    series: 'ashstone',
    capacity: '20oz',
    category: 'bottle',
    description: '20oz ashstone style water bottle, great for workouts and daily use.',
    stock: 100
  },
  {
    id: 12,
    name: '6OZ ASHSTONE TUMBLER',
    price: 16.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20ashstone%20style&image_size=square',
    series: 'ashstone',
    capacity: '6oz',
    category: 'tumbler',
    description: '6oz ashstone style tumbler, perfect for small servings of hot or cold drinks.',
    stock: 100
  },
  
  // 巴洛克系列
  {
    id: 13,
    name: '50OZ BAROQUE WINE CHILLER',
    price: 42.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20baroque%20style%20elegant%20design&image_size=square',
    series: 'baroque',
    capacity: '50oz',
    category: 'wine-chiller',
    description: 'Elegant baroque style wine chiller with ornate design. Perfect for special occasions.',
    stock: 100
  },
  {
    id: 14,
    name: '20OZ BAROQUE STYLE BOTTLE',
    price: 29.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20baroque%20style%20elegant%20design&image_size=square',
    series: 'baroque',
    capacity: '20oz',
    category: 'bottle',
    description: '20oz baroque style water bottle with elegant design, perfect for formal events.',
    stock: 100
  },
  {
    id: 15,
    name: '16OZ BAROQUE STYLE TUMBLER',
    price: 25.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20baroque%20style%20elegant%20design&image_size=square',
    series: 'baroque',
    capacity: '16oz',
    category: 'tumbler',
    description: '16oz baroque style tumbler with ornate details, ideal for special occasions.',
    stock: 100
  },
  {
    id: 16,
    name: '6OZ BAROQUE STYLE TUMBLER',
    price: 17.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20baroque%20style%20elegant%20design&image_size=square',
    series: 'baroque',
    capacity: '6oz',
    category: 'tumbler',
    description: '6oz baroque style tumbler, perfect for espresso or small drinks at formal events.',
    stock: 100
  },
  {
    id: 17,
    name: '24OZ BAROQUE STYLE BOTTLE',
    price: 34.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20baroque%20style%20elegant%20design&image_size=square',
    series: 'baroque',
    capacity: '24oz',
    category: 'bottle',
    description: '24oz baroque style water bottle with intricate design, perfect for formal settings.',
    stock: 100
  },
  {
    id: 18,
    name: '10OZ BAROQUE STYLE TUMBLER',
    price: 21.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20baroque%20style%20elegant%20design&image_size=square',
    series: 'baroque',
    capacity: '10oz',
    category: 'tumbler',
    description: '10oz baroque style tumbler, ideal for hot drinks at formal gatherings.',
    stock: 100
  },
  
  // 泼墨派对系列
  {
    id: 19,
    name: '50OZ SPLASH PARTY WINE CHILLER',
    price: 41.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20splash%20party%20colorful%20design&image_size=square',
    series: 'splash-party',
    capacity: '50oz',
    category: 'wine-chiller',
    description: 'Vibrant splash party style wine chiller with colorful design. Perfect for parties and celebrations.',
    stock: 100
  },
  {
    id: 20,
    name: '24OZ SPLASH PARTY BOTTLE',
    price: 33.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20splash%20party%20colorful%20design&image_size=square',
    series: 'splash-party',
    capacity: '24oz',
    category: 'bottle',
    description: '24oz splash party style water bottle with vibrant colors, perfect for active lifestyles.',
    stock: 100
  },
  {
    id: 21,
    name: '16OZ SPLASH PARTY TUMBLER',
    price: 24.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20splash%20party%20colorful%20design&image_size=square',
    series: 'splash-party',
    capacity: '16oz',
    category: 'tumbler',
    description: '16oz splash party style tumbler with colorful design, great for outdoor activities.',
    stock: 100
  },
  {
    id: 22,
    name: '20OZ SPLASH PARTY BOTTLE',
    price: 30.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20splash%20party%20colorful%20design&image_size=square',
    series: 'splash-party',
    capacity: '20oz',
    category: 'bottle',
    description: '20oz splash party style water bottle, perfect for workouts and outdoor adventures.',
    stock: 100
  },
  {
    id: 23,
    name: '10OZ SPLASH PARTY TUMBLER',
    price: 20.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20splash%20party%20colorful%20design&image_size=square',
    series: 'splash-party',
    capacity: '10oz',
    category: 'tumbler',
    description: '10oz splash party style tumbler, ideal for hot or cold drinks on the go.',
    stock: 100
  },
  {
    id: 24,
    name: '6OZ SPLASH PARTY TUMBLER',
    price: 18.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20splash%20party%20colorful%20design&image_size=square',
    series: 'splash-party',
    capacity: '6oz',
    category: 'tumbler',
    description: '6oz splash party style tumbler, perfect for small drinks and shots.',
    stock: 100
  },
  
  // 其他系列
  {
    id: 25,
    name: '24OZ CLASSIC STYLE BOTTLE',
    price: 31.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2024oz%20classic%20style&image_size=square',
    series: 'classic',
    capacity: '24oz',
    category: 'bottle',
    description: '24oz classic style water bottle with timeless design, perfect for everyday use.',
    stock: 100
  },
  {
    id: 26,
    name: '16OZ CLASSIC STYLE TUMBLER',
    price: 22.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2016oz%20classic%20style&image_size=square',
    series: 'classic',
    capacity: '16oz',
    category: 'tumbler',
    description: '16oz classic style tumbler, ideal for any occasion.',
    stock: 100
  },
  {
    id: 27,
    name: '20OZ SPORT STYLE BOTTLE',
    price: 28.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%2020oz%20sport%20style&image_size=square',
    series: 'sport',
    capacity: '20oz',
    category: 'bottle',
    description: '20oz sport style water bottle, perfect for workouts and active lifestyles.',
    stock: 100
  },
  {
    id: 28,
    name: '10OZ SPORT STYLE TUMBLER',
    price: 19.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%2010oz%20sport%20style&image_size=square',
    series: 'sport',
    capacity: '10oz',
    category: 'tumbler',
    description: '10oz sport style tumbler, great for post-workout drinks.',
    stock: 100
  },
  {
    id: 29,
    name: '50OZ CLASSIC WINE CHILLER',
    price: 38.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20wine%20chiller%2050oz%20classic%20style&image_size=square',
    series: 'classic',
    capacity: '50oz',
    category: 'wine-chiller',
    description: '50oz classic style wine chiller, perfect for any wine collection.',
    stock: 100
  },
  {
    id: 30,
    name: '6OZ CLASSIC STYLE TUMBLER',
    price: 16.99,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20tumbler%206oz%20classic%20style&image_size=square',
    series: 'classic',
    capacity: '6oz',
    category: 'tumbler',
    description: '6oz classic style tumbler, ideal for small servings of hot or cold drinks.',
    stock: 100
  }
];

// 用户数据
let users = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@ticore.com",
    password: "admin123", // 明文密码用于测试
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
  findAll: (where = {}) => {
    return Promise.resolve(products.filter(product => {
      for (const key in where) {
        if (product[key] !== where[key]) {
          return false;
        }
      }
      return true;
    }));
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
  findOne: (where = {}) => {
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
  findAll: (where = {}) => {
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
  findOne: (where = {}) => {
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