import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { ArcoResolver } from 'unplugin-vue-components/resolvers'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // 第三个参数留空，表示加载全部环境变量（含非 VITE_ 前缀的代理配置）
  const env = loadEnv(mode, process.cwd(), '')

  const apiPrefix = env.VITE_API_BASE_URL || '/api'
  const proxyTarget = env.VITE_API_PROXY_TARGET || 'http://localhost:8080'

  return {
    plugins: [
      vue(),
      // Arco 组件按需引入，避免全量打包；sideEffects 关闭以便由 less 统一控制主题
      Components({
        dts: 'src/types/components.d.ts',
        resolvers: [
          ArcoResolver({
            sideEffect: true,
            importStyle: 'less',
          }),
        ],
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          // 主题变量集中覆盖，不要在业务组件里散落改 Arco 变量
          modifyVars: {
            hack: `true; @import (reference) "${fileURLToPath(
              new URL('./src/styles/theme.less', import.meta.url),
            )}";`,
          },
        },
      },
    },
    server: {
      host: true,
      port: 5173,
      open: false,
      proxy: {
        // 开发环境统一通过前缀转发，规避浏览器跨域
        [apiPrefix]: {
          target: proxyTarget,
          changeOrigin: true,
          // 后端若无同名前缀，这里负责剥离
          rewrite: (path) => path.replace(new RegExp(`^${apiPrefix}`), ''),
        },
      },
    },
    build: {
      target: 'es2015',
      outDir: 'dist',
      sourcemap: false,
      chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          // 拆分大体积依赖，改善首屏缓存命中
          manualChunks: {
            vue: ['vue', 'vue-router'],
            arco: ['@arco-design/web-vue'],
          },
        },
      },
    },
  }
})
