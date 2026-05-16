import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/user'
  },
  {
    path: '/user',
    name: 'User',
    component: () => import('../views/UserView.vue')
  },
  {
    path: '/ai',
    name: 'AI',
    component: () => import('../views/AIView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(), // 兼容 Electron 运行方式
  routes
})

export default router
