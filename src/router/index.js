import { createRouter, createWebHistory } from 'vue-router'
import OrderDetail from '../views/OrderDetail.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/catalog',
    name: 'Catalog',
    component: () => import('../views/Catalog.vue')
  },
  {
    path: '/beach',
    name: 'Beach',
    component: () => import('../views/Beach.vue')
  },
  {
    path: '/home',
    name: 'HomeCategory',
    component: () => import('../views/HomeCategory.vue')
  },
  {
    path: '/office',
    name: 'Office',
    component: () => import('../views/Office.vue')
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../views/Cart.vue')
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('../views/Checkout.vue')
  },
  {
    path: '/order-success',
    name: 'OrderSuccess',
    component: () => import('../views/OrderSuccess.vue')
  },
  {
    path: '/payment',
    name: 'Payment',
    component: () => import('../views/Payment.vue')
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: () => import('../views/ProductDetail.vue')
  },
  {
    path: '/account',
    name: 'Account',
    component: () => import('../views/Account.vue')
  },
  {
    path: '/account/profile',
    name: 'Profile',
    component: () => import('../views/Profile.vue')
  },
  {
    path: '/account/orders',
    name: 'Orders',
    component: () => import('../views/Profile.vue')
  },
  {
    path: '/account/orders/:orderId',
    name: 'OrderDetail',
    component: OrderDetail
  },
  {
    path: '/account/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/account/register',
    name: 'Register',
    component: () => import('../views/Register.vue')
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/Contact.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// 路由守卫：未登录用户不能访问账户页面
// 受保护路由（需要登录才能访问）
const protectedRoutes = ['/account/profile', '/account/orders', '/account']
// 公开认证路由（登录、注册页本身不需要登录，必须排除避免无限跳转）
const publicAuthRoutes = ['/account/login', '/account/register']

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  // 公开认证路由直接放行，避免无限跳转
  if (publicAuthRoutes.includes(to.path)) {
    next()
    return
  }

  // 检查是否为受保护路由（精确匹配或以路径+斜杠开头）
  const isProtected = protectedRoutes.some(route =>
    to.path === route || to.path.startsWith(route + '/')
  )

  if (isProtected && !token) {
    next('/account/login')
  } else {
    next()
  }
})

export default router