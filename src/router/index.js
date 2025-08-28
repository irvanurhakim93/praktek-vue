import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/halo',
      name: 'halo',
      component: () => import('../views/Halo.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue'),
    },
    {
      path: '/haloapi',
      name: 'halo api',
      component: () => import('../views/HaloApi.vue')
    },
    {
      path: '/beranda',
      name: 'beranda',
      component: () => import('../views/Beranda.vue')
    }
  ],
})

export default router
