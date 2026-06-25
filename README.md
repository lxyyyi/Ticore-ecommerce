# Ticore 电商网站

一个现代化的电商网站，提供流畅的用户体验和丰富的功能。

## 项目简介

Ticore是一个功能完整的电商网站，提供商品展示、购物车、用户账户、订单管理、支付等功能。网站采用Vue 3和Express构建，使用MySQL数据库存储数据。

## 功能特性

### 核心功能
- **商品展示**: 支持分类浏览、搜索功能、商品详情展示
- **购物车**: 添加商品、数量调整、移除商品、订单汇总
- **用户账户**: 注册登录、个人信息管理、地址管理
- **订单管理**: 订单创建、订单查询、订单状态追踪
- **支付系统**: 支持多种支付方式（信用卡、PayPal、Apple Pay、Google Pay）

### 设计特色
- **Apple风格设计**: 简洁优雅的界面设计
- **响应式布局**: 完美适配桌面端和移动端
- **高级动画效果**: 3D效果、流体动画、粒子系统
- **深色模式支持**: 提供舒适的夜间浏览体验
- **全屏搜索**: 实时联想过滤、关键词高亮、搜索历史

### 用户体验
- **滚动动画**: 页面元素渐入效果
- **微交互**: 按钮悬停、卡片翻转等交互效果
- **快捷操作**: 快速添加到购物车、快速查看商品
- **智能导航**: 自动缩小的导航栏、面包屑导航

## 技术栈

### 前端
- **Vue 3**: 渐进式JavaScript框架
- **Vue Router**: 路由管理
- **Vite**: 现代化的构建工具
- **CSS3**: 高级动画和过渡效果

### 后端
- **Express**: Node.js Web框架
- **MySQL**: 关系型数据库
- **Sequelize**: ORM框架
- **JWT**: 用户认证
- **bcryptjs**: 密码加密

## 项目结构

```
Ticore/
├── backend/                 # 后端代码
│   ├── config/             # 配置文件
│   │   ├── db.js          # 数据库连接
│   │   └── mysql_init.sql # 数据库初始化脚本
│   ├── models/            # 数据模型
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/            # 路由
│   │   ├── products.js
│   │   ├── users.js
│   │   ├── orders.js
│   │   └── cart.js
│   └── server.js          # 服务器入口
├── src/                   # 前端代码
│   ├── components/        # 组件
│   │   └── AppleSearch.vue
│   ├── router/           # 路由配置
│   │   └── index.js
│   ├── styles/           # 样式文件
│   │   ├── main.css
│   │   ├── advanced-animations.css
│   │   └── ultra-animations.css
│   ├── views/            # 页面组件
│   │   ├── Home.vue
│   │   ├── Catalog.vue
│   │   ├── ProductDetail.vue
│   │   ├── Cart.vue
│   │   ├── Checkout.vue
│   │   ├── Payment.vue
│   │   ├── Orders.vue
│   │   ├── Profile.vue
│   │   ├── Login.vue
│   │   └── Register.vue
│   ├── App.vue           # 根组件
│   └── main.js           # 入口文件
├── index.html            # HTML模板
├── package.json          # 前端依赖
└── vite.config.js        # Vite配置
```

## 安装步骤

### 前置要求
- Node.js (v14 或更高版本)
- MySQL (v5.7 或更高版本)
- npm 或 yarn

### 1. 克隆项目
```bash
git clone <repository-url>
cd Ticore
```

### 2. 安装前端依赖
```bash
npm install
```

### 3. 安装后端依赖
```bash
cd backend
npm install
```

### 4. 配置数据库
- 创建MySQL数据库：`ticore`
- 配置数据库连接信息（在 `backend/config/db.js` 中）
- 运行数据库初始化脚本（可选）

### 5. 配置环境变量
在 `backend` 目录下创建 `.env` 文件：
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ticore
JWT_SECRET=your_jwt_secret
```

## 运行项目

### 启动后端服务
```bash
cd backend
npm start
```
后端服务将在 `http://localhost:5000` 运行

### 启动前端服务
```bash
cd ..
npm run dev
```
前端服务将在 `http://localhost:3000` 运行

## 开发模式

### 前端开发
```bash
npm run dev
```

### 后端开发（使用nodemon自动重启）
```bash
cd backend
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## API接口

### 商品相关
- `GET /api/products` - 获取所有商品
- `GET /api/products/:id` - 获取单个商品详情
- `GET /api/products/category/:category` - 按分类获取商品

### 用户相关
- `POST /api/users/register` - 用户注册
- `POST /api/users/login` - 用户登录
- `GET /api/users/profile` - 获取用户信息
- `PUT /api/users/profile` - 更新用户信息

### 购物车相关
- `GET /api/cart` - 获取购物车
- `POST /api/cart` - 添加商品到购物车
- `PUT /api/cart/:itemId` - 更新购物车商品数量
- `DELETE /api/cart/:itemId` - 从购物车移除商品

### 订单相关
- `POST /api/orders` - 创建订单
- `GET /api/orders` - 获取用户订单列表
- `GET /api/orders/:id` - 获取订单详情

## 页面路由

- `/` - 首页
- `/catalog` - 商品目录
- `/product/:id` - 商品详情
- `/cart` - 购物车
- `/checkout` - 结账
- `/payment` - 支付
- `/order-success` - 订单成功
- `/account` - 账户中心
- `/account/profile` - 个人资料
- `/account/orders` - 我的订单
- `/account/login` - 登录
- `/account/register` - 注册
- `/about` - 关于我们
- `/contact` - 联系我们

## 特色功能说明

### Apple风格全屏搜索
- 点击搜索图标打开全屏搜索界面
- 实时联想过滤商品
- 300ms防抖处理优化性能
- 关键词高亮显示
- 搜索历史记录
- 热门搜索推荐
- 支持回车键搜索

### 响应式导航栏
- 滚动时自动缩小导航栏
- 毛玻璃效果背景
- 购物车数量动态显示
- 用户下拉菜单

### 高级动画效果
- 3D立方体旋转
- 液体流动效果
- 粒子系统
- 霓虹文字效果
- 渐变文字
- 鼠标跟随效果
- 视差滚动

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 许可证

MIT License

## 联系方式

如有问题或建议，请联系开发团队。

---

**注意**: 本项目为学习和演示目的，请勿用于生产环境。