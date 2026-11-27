<template>
  <a-layout class="basic-layout">
    <a-layout-sider
      v-model:collapsed="collapsed"
      :width="220"
      collapsible
      breakpoint="lg"
      class="basic-layout__sider"
    >
      <div class="basic-layout__logo">
        <span v-if="!collapsed">{{ appTitle }}</span>
        <span v-else>M</span>
      </div>
      <a-menu
        :selected-keys="selectedKeys"
        :auto-open-selected="true"
        @menu-item-click="handleMenuClick"
      >
        <a-menu-item v-for="item in menuItems" :key="item.name">
          {{ item.title }}
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <a-layout>
      <a-layout-header class="basic-layout__header">
        <a-breadcrumb>
          <a-breadcrumb-item>{{ currentTitle }}</a-breadcrumb-item>
        </a-breadcrumb>
      </a-layout-header>

      <a-layout-content class="basic-layout__content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const collapsed = ref(false)
const appTitle = import.meta.env.VITE_APP_TITLE || 'Multica Enterprise'

// 菜单由路由表推导，新增页面只需改 routes.ts，无需同步维护两份配置
const menuItems = computed(() => {
  const layoutRoute = router.getRoutes().find((item) => item.path === '/')
  return (layoutRoute?.children ?? [])
    .filter((child) => child.name && child.meta?.title)
    .map((child) => ({
      name: String(child.name),
      title: child.meta?.title as string,
    }))
})

const selectedKeys = computed(() => (route.name ? [String(route.name)] : []))

const currentTitle = computed(() => (route.meta?.title as string) || '')

function handleMenuClick(key: string) {
  if (key !== route.name) {
    router.push({ name: key })
  }
}
</script>

<style scoped lang="less">
.basic-layout {
  height: 100%;

  &__sider {
    border-right: 1px solid var(--color-border-2);
  }

  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 56px;
    font-size: 16px;
    font-weight: 600;
    color: var(--color-text-1);
    white-space: nowrap;
    overflow: hidden;
  }

  &__header {
    display: flex;
    align-items: center;
    height: 56px;
    padding: 0 20px;
    background-color: var(--color-bg-2);
    border-bottom: 1px solid var(--color-border-2);
  }

  &__content {
    padding: 16px 20px;
    overflow: auto;
    background-color: var(--color-fill-1);
  }
}
</style>
