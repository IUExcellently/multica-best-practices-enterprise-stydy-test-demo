<template>
  <a-card title="关于" :bordered="false">
    <a-typography>
      <a-typography-paragraph>
        企业级前端基线工程，约定优先于配置，便于多人协作时保持一致。
      </a-typography-paragraph>
      <a-typography-title :heading="6">目录约定</a-typography-title>
      <a-typography-paragraph>
        <ul>
          <li><code>src/api</code>：按业务域拆分的接口声明</li>
          <li><code>src/utils/request.ts</code>：axios 实例与统一拦截</li>
          <li><code>src/router</code>：路由表与导航守卫</li>
          <li><code>src/layouts</code>：页面外壳</li>
          <li><code>src/views</code>：页面级组件</li>
          <li><code>src/styles</code>：全局样式与 Arco 主题变量</li>
        </ul>
      </a-typography-paragraph>
    </a-typography>
  </a-card>
</template>
