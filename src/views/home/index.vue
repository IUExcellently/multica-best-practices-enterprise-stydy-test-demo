<template>
  <div class="home">
    <a-card title="代理链路自检" :bordered="false">
      <a-space direction="vertical" size="medium" fill>
        <a-alert type="info">
          请求前缀 <code>{{ apiBaseUrl }}</code> 在开发环境由 vite
          <code>server.proxy</code> 转发，无需后端配置 CORS。
        </a-alert>

        <a-space>
          <a-button type="primary" :loading="loading" @click="handleCheck">
            调用 {{ apiBaseUrl }}/health
          </a-button>
          <a-button @click="handleReset">重置</a-button>
        </a-space>

        <a-typography-text v-if="result" type="success">
          请求成功：{{ result }}
        </a-typography-text>
        <a-typography-text v-else-if="errorText" type="danger">
          {{ errorText }}
        </a-typography-text>
      </a-space>
    </a-card>

    <a-card title="技术栈" :bordered="false" class="home__stack">
      <a-descriptions :column="2" bordered>
        <a-descriptions-item
          v-for="item in stack"
          :key="item.label"
          :label="item.label"
        >
          {{ item.value }}
        </a-descriptions-item>
      </a-descriptions>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import { fetchHealth } from '@/api/health'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api'

const loading = ref(false)
const result = ref('')
const errorText = ref('')

const stack = [
  { label: '框架', value: 'Vue 3 (setup 语法)' },
  { label: '构建', value: 'Vite' },
  { label: '组件库', value: 'Arco Design Vue（按需引入）' },
  { label: '路由', value: 'Vue Router 4' },
  { label: '语言', value: 'TypeScript (strict)' },
  { label: '请求', value: 'axios + 统一拦截' },
]

async function handleCheck() {
  loading.value = true
  result.value = ''
  errorText.value = ''
  try {
    const data = await fetchHealth()
    result.value = JSON.stringify(data)
  } catch {
    // 后端未启动时属于预期情况，这里给出排查提示而非报错弹窗
    errorText.value = `请求未成功。请确认 VITE_API_PROXY_TARGET 指向的后端已启动，且提供 ${apiBaseUrl}/health 接口。`
  } finally {
    loading.value = false
  }
}

function handleReset() {
  result.value = ''
  errorText.value = ''
}
</script>

<style scoped lang="less">
.home {
  &__stack {
    margin-top: 16px;
  }
}
</style>
