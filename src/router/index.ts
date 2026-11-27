import { createRouter, createWebHistory } from 'vue-router'

import { routes } from './routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to, _from, next) => {
  // 鉴权钩子预留位置：此处接入 token 校验与登录重定向
  next()
})

router.afterEach((to) => {
  const appTitle = import.meta.env.VITE_APP_TITLE || 'Multica Enterprise'
  const pageTitle = to.meta?.title as string | undefined
  document.title = pageTitle ? `${pageTitle} - ${appTitle}` : appTitle
})

export default router
