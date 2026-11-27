import { createApp } from 'vue'

import App from './App.vue'
import router from './router'
import './styles/index.less'

// Arco 组件由 unplugin-vue-components 按需引入，此处只需引入全局重置样式
const app = createApp(App)

app.use(router)
app.mount('#app')
