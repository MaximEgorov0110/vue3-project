import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useUserStore } from '../store/modules/users'

const MainPage = () => import('../pages/MainPage.vue')
const BasketPage = () => import('../pages/BasketPage.vue')
const OrderPage = () => import('../pages/OrderPage.vue')
const ProductPage = () => import('../pages/ProductPage.vue')
const AuthPage = () => import('../pages/AuthPage.vue')


const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'main',
    component: MainPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/basket',
    name: 'basket',
    component: BasketPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/order',
    name: 'order',
    component: OrderPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/product/:id',
    name: 'product',
    component: ProductPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/auth',
    name: 'Auth',
    component: AuthPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/registration',
    name: 'Registration',
    component: AuthPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore();

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/auth');
  } else if ((to.path === '/auth' || to.path === '/registration') && userStore.isLoggedIn) {
    next('/');
  } else {
    next();
  }
});

export default router