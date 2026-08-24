# Ticore 跨境电商网站

一个现代化的高端不锈钢饮品器具跨境电商网站，采用 Apple 风格设计，集成智能客服助手，提供流畅的用户体验和完整的电商功能。

## 项目简介

Ticore 是一个功能完整的跨境电商网站，专注于高端不锈钢饮品器具销售，面向海外C端消费者和企业批量采购商户。网站提供商品展示、购物车、用户账户、订单管理、支付等完整功能，并集成了基于 Dify 的智能客服助手，支持中英双语服务。采用 Vue 3 + Express 构建，支持 MySQL 数据库和内存存储两种模式。

## 功能特性

### 核心电商功能
- **商品展示**: 分类浏览、搜索功能、商品详情展示、新品上架
- **购物车**: 添加商品、数量调整、移除商品、订单汇总、全选功能
- **用户账户**: 注册登录、个人信息管理、地址管理、登出功能
- **订单管理**: 订单创建、订单查询、订单状态追踪
- **支付系统**: 支持多种支付方式模拟（信用卡、PayPal、Apple Pay、Google Pay）
- **搜索功能**: 全屏搜索、实时过滤、关键词高亮

### 智能客服助手（Dify Chatbot）
- **AI 智能问答**: 7x24小时在线服务，基于知识库自动回答常见问题
- **中英双语**: 自动识别用户语言，提供双语服务
- **对话记忆管理**: `conversation_id` 由 Dify SDK 自动生成与管理（标准 UUID 格式）
- **用户信息同步**: 登录/注册后自动同步用户姓名、邮箱到客服系统
- **批量采购对接**: 识别批发需求，自动收集客户信息并引导登记
- **商品咨询**: 解答产品材质、规格、价格等问题
- **订单支持**: 查询订单状态、物流追踪、退换货流程指导
- **页面来源追踪**: 客服后台可查看用户浏览页面（page_url / page_title / language）
- **品牌色设计**: 品牌蓝 `#1C64F2`、圆形气泡、scale 悬停动画、移动端全屏弹窗
- **固定定位**: 弹窗始终固定在右下角，不受页面滚动影响

### 设计特色
- **Apple 风格设计**: 简洁优雅的界面设计，大量留白，精致排版
- **响应式布局**: 完美适配桌面端和移动端
- **高级动画效果**: 滚动渐入、卡片悬停、平滑过渡
- **深色模式支持**: 自动检测系统偏好，提供舒适的夜间浏览体验
- **毛玻璃效果**: 导航栏、弹窗等采用 backdrop-filter 毛玻璃效果

### 用户体验
- **滚动动画**: 页面元素渐入效果
- **微交互**: 按钮悬停、卡片翻转等交互效果
- **快捷操作**: 快速添加到购物车
- **智能导航**: 滚动时自动缩小的导航栏、面包屑导航
- **Toast 通知**: 操作反馈提示

## 技术栈

### 前端
- **Vue 3**: 渐进式 JavaScript 框架
- **Vue Router**: 路由管理
- **Vite**: 现代化的构建工具
- **CSS3**: 高级动画和过渡效果
- **Design Tokens**: 统一的颜色、排版系统

### 后端
- **Express**: Node.js Web 框架
- **MySQL**: 关系型数据库（可选）
- **内存存储**: 轻量级内存数据存储（fallback）
- **Sequelize**: ORM 框架
- **JWT**: 用户认证
- **bcryptjs**: 密码加密

### 智能客服
- **Dify**: AI 智能客服平台
- **RAG 检索**: 基于 FAQ 知识库的智能问答
- **Web SDK**: Dify 嵌入式客服组件

## 项目结构

```
Ticore/
├── .gitignore              # Git 忽略配置
├── index.html              # HTML 模板（含客服助手嵌入代码）
├── package.json            # 前端依赖
├── vite.config.js          # Vite 配置
├── README.md               # 项目说明文档
├── docs/                   # 文档目录
│   ├── FAQ.md              # 智能客服FAQ知识库（合并版，作参考）
│   ├── Product-FAQ.md      # 产品知识库（Product KB：材质/系列/SKU/保养）
│   ├── Policy-FAQ.md       # 政策知识库（Policy KB：退换货/物流/支付/批发）
│   └── policies/           # 详细政策条款文档
├── backend/                # 后端代码
│   ├── config/             # 配置文件
│   │   ├── db.js          # 数据库连接
│   │   ├── memoryStorage.js # 内存存储（fallback）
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
│   ├── package.json       # 后端依赖
│   └── server.js          # 服务器入口
└── src/                   # 前端代码
    ├── components/        # 组件
    │   ├── AppleSearch.vue # 全屏搜索组件
    │   ├── ToastContainer.vue # Toast 通知组件
    │   ├── SkeletonLoader.vue # 骨架屏组件
    │   └── EmptyState.vue # 空状态组件
    ├── router/           # 路由配置
    │   └── index.js
    ├── styles/           # 样式文件
    │   ├── main.css      # 主样式（设计令牌）
    │   ├── advanced-animations.css # 高级动画
    │   └── ultra-animations.css   # 特效动画
    ├── views/            # 页面组件
    │   ├── Home.vue      # 首页（轮播、产品展示）
    │   ├── Catalog.vue   # 商品目录（筛选、排序）
    │   ├── ProductDetail.vue # 商品详情
    │   ├── Cart.vue      # 购物车
    │   ├── Checkout.vue  # 结账
    │   ├── Payment.vue   # 支付
    │   ├── OrderSuccess.vue # 订单成功
    │   ├── Orders.vue    # 订单列表
    │   ├── Profile.vue   # 个人资料
    │   ├── Account.vue   # 账户中心
    │   ├── Login.vue     # 登录（集成客服用户同步）
    │   ├── Register.vue  # 注册（集成客服用户同步）
    │   ├── About.vue     # 关于我们
    │   ├── Contact.vue   # 联系我们
    │   ├── Beach.vue     # 海滩场景
    │   ├── Office.vue    # 办公场景
    │   ├── HomeCategory.vue # 家居场景
    │   └── NotFound.vue  # 404 页面
    ├── App.vue           # 根组件（导航栏、页脚、客服用户同步）
    └── main.js           # 入口文件
```

## 安装步骤

### 前置要求
- Node.js (v16 或更高版本)
- MySQL (v5.7 或更高版本) - 可选
- Dify 服务 - 用于智能客服（可选，本地开发可跳过）
- npm 或 yarn

### 1. 克隆项目
```bash
git clone https://github.com/opoprosenba/Ticore-Website.git
cd Ticore-Website
```

### 2. 安装前端依赖
```bash
npm install
```

### 3. 安装后端依赖
```bash
cd backend
npm install
cd ..
```

### 4. 配置数据库（可选）
如果需要使用 MySQL 数据库：
- 创建 MySQL 数据库：`ticore`
- 配置数据库连接信息（在 `backend/config/db.js` 中）
- 启动 MySQL 服务

**注意**: 如果未启动 MySQL，系统会自动切换到内存存储模式，可以正常使用但数据不会持久化。

### 5. 配置环境变量（可选）
在 `backend` 目录下创建 `.env` 文件：
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ticore
DB_PORT=3306
JWT_SECRET=your_jwt_secret_here
```

### 6. 配置智能客服（可选）
智能客服通过 Dify 平台提供，配置信息在 `index.html` 中：
- **token**: Dify 应用 token
- **baseUrl**: Dify 服务地址（本地默认 `http://localhost`）
- **embed.min.js**: Dify 嵌入式 SDK 地址

如果不需要智能客服，可注释或删除 `index.html` 中的客服相关脚本。

## 运行项目

### 启动后端服务
```bash
cd backend
node server.js
```
后端服务将在 `http://localhost:5000` 运行

### 启动前端服务
```bash
npm run dev
```
前端服务将在 `http://localhost:3000` 运行

### 启动 Dify 服务（可选）
如需使用智能客服功能，请启动 Dify 服务：
```bash
# Dify 服务地址需与 index.html 中的 baseUrl 一致
# 默认配置为 http://localhost（端口80）
```

## 开发模式

### 前端开发
```bash
npm run dev
```

### 后端开发（使用 nodemon 自动重启）
```bash
cd backend
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## API 接口

### 商品相关
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | `/api/products` | 获取所有商品（支持筛选） |
| GET | `/api/products/new-arrivals` | 获取新品列表 |
| GET | `/api/products/:id` | 获取单个商品详情 |
| POST | `/api/products` | 创建商品（管理员） |
| PUT | `/api/products/:id` | 更新商品（管理员） |
| DELETE | `/api/products/:id` | 删除商品（管理员） |

**筛选参数**:
- `series` - 系列（summer-cool, sweet-cool, girly-dream, elegant-floral, classic-minimalist, fantasy-theme, holiday-limited, luxury-premium）
- `capacity` - 容量（12oz, 16oz, 20oz, 24oz, 32oz）
- `category` - 类别（tumbler, large-tumbler, straw-cup, mug）

### 用户相关
| 方法 | 路径 | 描述 |
|------|------|------|
| POST | `/api/users/register` | 用户注册 |
| POST | `/api/users/login` | 用户登录 |
| GET | `/api/users/profile` | 获取用户信息（需认证） |
| PUT | `/api/users/profile` | 更新用户信息（需认证） |
| POST | `/api/users/addresses` | 添加收货地址（需认证） |
| PUT | `/api/users/addresses/:id` | 更新收货地址（需认证） |
| DELETE | `/api/users/addresses/:id` | 删除收货地址（需认证） |

### 购物车相关
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | `/api/cart` | 获取购物车（需认证） |
| PUT | `/api/cart/update` | 更新购物车（需认证） |
| POST | `/api/cart/add` | 添加商品到购物车（需认证） |
| DELETE | `/api/cart/remove/:productId` | 从购物车移除商品（需认证） |
| DELETE | `/api/cart/clear` | 清空购物车（需认证） |

### 订单相关
| 方法 | 路径 | 描述 |
|------|------|------|
| POST | `/api/orders` | 创建订单 |
| GET | `/api/orders` | 获取用户订单列表（需认证） |
| GET | `/api/orders/:id` | 获取订单详情（需认证） |
| PUT | `/api/orders/:id/status` | 更新订单状态（管理员） |

### 健康检查
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | `/api/health` | 检查服务状态和存储模式 |

## 页面路由

| 路径 | 页面 | 描述 |
|------|------|------|
| `/` | 首页 | 轮播图、精选产品、使用场景 |
| `/catalog` | 商品目录 | 分类筛选、排序、商品网格 |
| `/product/:id` | 商品详情 | 多图展示、规格、相关推荐 |
| `/cart` | 购物车 | 商品列表、数量调整、订单汇总 |
| `/checkout` | 结账 | 账单信息、配送地址、支付方式 |
| `/payment` | 支付 | 支付方式选择、订单确认 |
| `/order-success` | 订单成功 | 订单确认信息 |
| `/account` | 账户中心 | 账户导航 |
| `/account/profile` | 个人资料 | 用户信息管理 |
| `/account/orders` | 我的订单 | 订单历史记录 |
| `/account/login` | 登录 | 用户登录（集成客服同步） |
| `/account/register` | 注册 | 用户注册（集成客服同步） |
| `/about` | 关于我们 | 品牌故事 |
| `/contact` | 联系我们 | 联系表单 |
| `/beach` | 海滩场景 | 海滩主题商品 |
| `/office` | 办公场景 | 办公主题商品 |
| `/home-category` | 家居场景 | 家居主题商品 |
| `*` | 404 页面 | 页面未找到 |

## 智能客服助手

### 功能介绍
智能客服助手基于 Dify 平台构建，提供以下服务：

1. **商品咨询**: 解答产品材质、规格、系列、价格等问题
2. **订单支持**: 查询订单状态、物流追踪、取消订单
3. **售后支持**: 退换货政策、退款流程
4. **物流咨询**: 配送地区、时效、运费计算
5. **批量采购**: 识别批发需求，引导填写采购信息
6. **账户操作**: 注册登录、密码找回、地址管理

### 核心特性

#### 对话记忆持久化
- **会话管理**: `conversation_id` 由 Dify SDK 自动生成与管理（必须为标准 UUID 格式）
- **设计取舍**: 早期版本曾尝试自定义 `guest_xxx` / `user_xxx` 字符串作为会话 ID，
  但 Dify 强制要求 UUID 格式，自定义字符串会被拒绝；因此改为让 Dify 全权管理
- **效果**: 用户在聊天面板内的对话历史由 Dify 侧维护；如需开启新会话，
  用户可在聊天面板手动切换

#### 用户信息同步
- **登录/注册**: 用户登录或注册成功后，自动同步姓名、邮箱到客服系统
- **登出**: 用户登出后，客服系统用户信息重置为游客模式
- **实现**: 通过自定义事件 `user-login` / `user-logout` 实现跨组件通信

#### 固定定位修复
- **问题**: 网站根容器的 `transform` 属性破坏了客服弹窗的 `fixed` 定位，导致弹窗跟随页面移动
- **解决方案**:
  1. CSS强制 `position: fixed !important` 和 `transform: none !important`
  2. 禁止拖拽弹窗 (`draggable: false`)
  3. 滚动时自动复位弹窗位置到右下角

### FAQ 知识库（V2.0 拆分）
知识库按检索特点拆分为两个独立文件，便于在 Dify 中分别配置检索参数：

| 知识库 | 文件 | 内容范围 | Top K | Rerank |
|--------|------|---------|-------|--------|
| Product KB | `docs/Product-FAQ.md` | 材质/系列/SKU/场景映射/类别对比/保养 | 3 | OFF |
| Policy KB | `docs/Policy-FAQ.md` | 退换货/物流/支付/账户/批发/人工客服 | 5 | ON |

合计 **88 条 Q&A**（中英双语对称），覆盖：
- 产品材质与保养（316 不锈钢 / 陶瓷 / 洗碗机 / 热饮 / 碳酸 / 冷藏）
- 8 个产品系列与 16 个 SKU（表格格式）
- 系列风格特点与场景推荐
- 跨境物流配送
- 7 天破损售后与退换货流程
- 支付方式与订单管理
- 批量批发采购（含 wholesale@ticore.com 专线）
- 账户操作与人工客服联系方式
- AI 权限边界声明（无权直接批准退款）

### 配置说明
客服助手配置在 `index.html` 中：

```javascript
window.difyChatbotConfig = {
  token: 'yoZzy1aiyxLjv7qd',       // Dify 应用 token
  baseUrl: 'https://udify.app',     // Dify Cloud 服务地址
  inputs: {
    language: navigator.language || 'en',  // 用户浏览器语言
    page_url: window.location.href,         // 当前页面 URL
    page_title: document.title              // 当前页面标题
  },
  // 不传 systemVariables.conversation_id —— Dify 要求 UUID 格式，自定义字符串会被拒绝
  // 由 Dify SDK 自动生成与管理会话 ID
  userVariables: {
    name: 'Guest',
    email: '',
    avatar_url: ''
  },
  placeholder: '咨询水杯、批发、物流相关问题...', // 输入框引导
  draggable: false // 禁止拖拽，位置永久固定
}
```

### 样式自定义
客服弹窗采用品牌色设计：
- 按钮颜色: `#1C64F2`（品牌蓝）
- 按钮圆角: `9999px`（圆形设计）
- 悬停效果: `transform: scale(1.05)`（放大 5%）
- 弹窗尺寸: `24rem × 40rem`（PC 端）
- 弹窗圆角: `16px`
- 移动端: `≤640px` 时全屏（`100vw × 100vh`，无圆角）
- 固定定位: `position: fixed !important`，`z-index: 9999`

### 事件监听
- `dify:ready`: SDK加载完成
- `dify:open`: 聊天窗口打开
- `dify:close`: 聊天窗口关闭
- `dify:message`: 用户发送消息
- `user-login`: 用户登录（自定义事件）
- `user-logout`: 用户登出（自定义事件）

## 特色功能说明

### Apple 风格全屏搜索
- 点击搜索图标打开全屏搜索界面
- 实时联想过滤商品
- 300ms 防抖处理优化性能
- 关键词高亮显示
- 搜索历史记录
- 热门搜索推荐

### 响应式导航栏
- 滚动时自动缩小导航栏
- 毛玻璃效果背景
- 购物车数量动态显示
- 用户下拉菜单（含登录/登出）

### 轮播图组件
- 自动轮播
- 手动切换
- 指示器导航
- 渐变蒙层效果

### 商品卡片
- 悬停显示添加按钮
- 懒加载图片
- 平滑缩放动画

### 深色模式
- 自动检测系统偏好
- 基于 CSS `prefers-color-scheme`
- 全局设计令牌支持

### 存储模式切换
- 优先尝试连接 MySQL 数据库
- 连接失败自动切换到内存存储
- 通过 `/api/health` 查看当前存储模式

## 设计令牌

项目使用统一的设计令牌系统：

```css
/* 颜色系统 */
--color-primary: #333;
--color-secondary: #666;
--color-accent: #0071e3;
--color-success: #34c759;
--color-warning: #ff9500;
--color-error: #ff3b30;

/* 灰色系列 */
--color-gray-100: #f5f5f7;
--color-gray-200: #e5e5ea;
--color-gray-300: #d1d1d6;
--color-gray-400: #c7c7cc;
--color-gray-500: #8e8e93;
--color-gray-600: #636366;
--color-gray-700: #48484a;
--color-gray-800: #3a3a3c;
--color-gray-900: #2c2c2e;

/* 字体系统 */
--font-family-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-size-xs: 0.75rem;
--font-size-sm: 0.875rem;
--font-size-base: 1rem;
--font-size-lg: 1.125rem;
--font-size-xl: 1.25rem;
--font-size-2xl: 1.5rem;
--font-size-3xl: 2rem;
--font-size-4xl: 2.5rem;
--font-size-5xl: 3rem;

/* 间距系统 */
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
--spacing-2xl: 3rem;

/* 圆角系统 */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;
```

## 部署上线指南

### 架构概览
```
用户浏览器 → Nginx(80/443) → Vue 前端(SPA)
                          → Express 后端(5000) → MySQL 数据库
                          → Dify Cloud(udify.app) 客服服务
```

### 方式一：一键脚本部署（推荐 Ubuntu 服务器）

```bash
# 1. 购买云服务器（阿里云/腾讯云 AWS/Google Cloud），选择 Ubuntu 22.04
# 2. SSH 连接服务器
ssh root@your_server_ip

# 3. 执行一键部署脚本
wget -O deploy.sh https://raw.githubusercontent.com/opoprosenba/Ticore-Website/main/deploy/deploy.sh
chmod +x deploy.sh
bash deploy.sh
```

### 方式二：手动部署

#### 第一步：服务器环境准备
```bash
# 安装 Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# 安装 PM2 进程管理器
npm install -g pm2

# 安装 Nginx
apt install -y nginx

# 安装 MySQL
apt install -y mysql-server
mysql_secure_installation
```

#### 第二步：获取代码并构建
```bash
cd /var/www
git clone https://github.com/opoprosenba/Ticore-Website.git ticore
cd ticore

# 安装前端依赖并构建
npm install
npm run build

# 安装后端依赖
cd backend
npm install
cd ..
```

#### 第三步：配置环境变量
```bash
# 创建生产环境变量文件
cat > backend/.env << 'EOF'
PORT=5000
DB_HOST=localhost
DB_USER=ticore
DB_PASSWORD=your_secure_password
DB_NAME=ticore
DB_PORT=3306
JWT_SECRET=change_this_to_random_string
NODE_ENV=production
EOF
```

#### 第四步：配置 MySQL
```bash
mysql -u root -p << 'EOF'
CREATE DATABASE IF NOT EXISTS ticore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'ticore'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON ticore.* TO 'ticore'@'localhost';
FLUSH PRIVILEGES;
EOF
```

#### 第五步：启动后端服务
```bash
# 使用 PM2 启动
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup systemd

# 查看状态
pm2 list
pm2 logs ticore-backend
```

#### 第六步：配置 Nginx
```bash
# 复制 Nginx 配置
sudo cp deploy/nginx.conf /etc/nginx/conf.d/ticore.conf

# 修改域名
sudo sed -i 's/yourdomain.com/yourdomain.com/g' /etc/nginx/conf.d/ticore.conf

# 测试并重载
sudo nginx -t
sudo systemctl restart nginx
```

#### 第七步：配置 SSL（HTTPS）
```bash
# 使用 Let's Encrypt 免费证书
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

#### 第八步：配置 Dify 客服
本项目使用 **Dify Cloud**（https://udify.app）托管客服助手，
无需在服务器部署 Dify Docker，前端通过 `index.html` 直连 Dify Cloud。

```bash
# 客服配置已在 index.html 中完成：
#   token:    'yoZzy1aiyxLjv7qd'
#   baseUrl:  'https://udify.app'
#   src:      'https://udify.app/embed.min.js'
#
# 部署 dist/ 后，访问 https://yourdomain.com
# 右下角将出现品牌蓝(#1C64F2) 聊天气泡按钮，点击即可发起对话。
#
# 如需更换 Dify 应用：
#   1. 在 https://udify.app 后台创建新应用并获取 token
#   2. 修改 index.html 中的 token、baseUrl、embed.min.js 的 id 三处
#   3. 重新 npm run build 并部署
```

### 常用运维命令
```bash
# 后端服务管理
pm2 list                          # 查看服务状态
pm2 logs ticore-backend           # 查看实时日志
pm2 restart ticore-backend        # 重启后端
pm2 stop ticore-backend           # 停止后端

# Nginx 管理
sudo systemctl status nginx       # 查看 Nginx 状态
sudo nginx -t                     # 测试配置
sudo systemctl reload nginx       # 重载配置

# 数据库管理
mysql -u ticore -p                # 连接数据库
mysqldump -u ticore -p ticore > backup.sql  # 备份
mysql -u ticore -p ticore < backup.sql      # 恢复

# 日志查看
tail -f logs/backend-error.log    # 后端错误日志
tail -f /var/log/nginx/access.log # Nginx 访问日志
```

### 项目文件说明
```
deploy/
├── deploy.sh        # 一键部署脚本
└── nginx.conf       # Nginx 生产环境配置

ecosystem.config.js  # PM2 进程管理配置

.env.development     # 开发环境变量
.env.production      # 生产环境变量
.env.example         # 环境变量模板

src/api/config.js    # 统一 API 请求配置（自动切换环境）
```

### 开发与生产环境切换
- **开发环境**：`npm run dev` → Vite 3000端口 + 代理到后端5000端口
- **生产构建**：`npm run build` → 输出到 `dist/` 目录
- **环境变量**：`VITE_API_BASE_URL` 控制前端 API 地址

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

**注意**: 本项目为学习和演示目的，请勿用于生产环境。图片资源来源于 AI 生成，仅供演示使用。
