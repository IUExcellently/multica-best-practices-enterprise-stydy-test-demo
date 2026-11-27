<template>
  <a-result status="404" subtitle="页面不存在或已被移除" class="not-found">
    <template #extra>
      <a-button type="primary" @click="router.replace('/home')">
        返回首页
      </a-button>
    </template>
  </a-result>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped lang="less">
.not-found {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}
</style>
