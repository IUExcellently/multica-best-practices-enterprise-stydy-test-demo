import type { RouteRecordRaw } from 'vue-router'

/**
 * 业务路由集中声明。
 * 需要外壳布局（侧边栏 + 顶栏）的页面挂在 BasicLayout 下；
 * 登录页、异常页等整页场景放在根层级。
 */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/BasicLayout.vue'),
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        meta: { title: '首页', icon: 'icon-home' },
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/views/about/index.vue'),
        meta: { title: '关于', icon: 'icon-info-circle' },
      },
    ],
  },
  {
    // 兜底路由必须放在最后，否则会抢占后续声明的路径
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '页面不存在' },
  },
]
