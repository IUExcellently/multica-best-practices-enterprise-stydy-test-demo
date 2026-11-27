# multica-best-practices-enterprise-by-yanzu-auto

企业级前端基线工程：Vue 3 + Arco Design Vue + Vue Router + TypeScript + Vite，内置开发环境代理。

## 技术栈

| 维度 | 选型 |
| --- | --- |
| 框架 | Vue 3.5（`<script setup>`） |
| 构建 | Vite 6 |
| 组件库 | Arco Design Vue 2（按需引入） |
| 路由 | Vue Router 4（history 模式） |
| 语言 | TypeScript 5.7（strict） |
| 请求 | axios + 统一拦截与解包 |
| 样式 | Less + Arco 主题变量覆盖 |

## 环境要求

Node.js >= 18。

## 快速开始

```bash
npm install
npm run dev
```

默认监听 `http://localhost:5173`。

## 可用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 类型检查 + 生产构建 |
| `npm run preview` | 本地预览构建产物 |
| `npm run type-check` | 仅执行类型检查 |

## 环境变量

仓库未提交 `.env` 文件，首次克隆后需在根目录自行创建。

`.env`（所有环境共享）：

```ini
VITE_APP_TITLE=Multica Enterprise
VITE_API_BASE_URL=/api
```

`.env.development`：

```ini
VITE_API_PROXY_TARGET=http://localhost:8080
```

`.env.production`：

```ini
VITE_API_BASE_URL=/api
```

缺失时 `vite.config.ts` 与 `src/utils/request.ts` 内有默认值兜底（前缀 `/api`，代理目标 `http://localhost:8080`），但建议显式声明。

## 代理机制

开发环境下，`VITE_API_BASE_URL`（默认 `/api`）既是 axios 的 `baseURL`，也是 `vite.config.ts` 中 `server.proxy` 的匹配键，二者由同一变量驱动，避免两处配置漂移。

请求链路：

```
浏览器 → /api/health → vite dev server → 剥离 /api 前缀 → VITE_API_PROXY_TARGET/health
```

因为请求同源到 dev server，浏览器不产生跨域，后端无需配置 CORS。

`rewrite` 默认剥离前缀。若后端本身带 `/api` 前缀，删除 `vite.config.ts` 中对应的 `rewrite` 一行即可。

生产环境没有 dev server，`/api` 前缀需由 Nginx 等网关转发到后端。

## 目录结构

```
├── public/              # 不经构建处理的静态资源
├── src/
│   ├── api/             # 按业务域拆分的接口声明
│   ├── assets/          # 参与构建的静态资源
│   ├── components/      # 跨页面复用的业务组件
│   ├── layouts/         # 页面外壳
│   │   └── BasicLayout.vue
│   ├── router/
│   │   ├── index.ts     # 实例与导航守卫
│   │   └── routes.ts    # 路由表
│   ├── styles/
│   │   ├── index.less   # 全局重置与通用类
│   │   └── theme.less   # Arco 主题变量覆盖
│   ├── utils/
│   │   └── request.ts   # axios 实例与统一拦截
│   ├── views/           # 页面级组件
│   ├── App.vue
│   ├── env.d.ts
│   └── main.ts
├── vite.config.ts
├── tsconfig.json        # 项目引用入口
├── tsconfig.app.json    # 源码编译配置
└── tsconfig.node.json   # 构建脚本编译配置
```

## 工程约定

**接口层**：请求统一走 `src/utils/request.ts` 导出的 `http<T>()`，它已解包后端 `{ code, message, data }` 结构，业务侧直接拿到 `data`。接口按业务域放在 `src/api/` 下并声明出入参类型。

需要自行处理异常的请求，传 `skipErrorMessage: true` 跳过全局错误提示。

业务成功码常量 `SUCCESS_CODE` 与状态码文案映射集中在 `request.ts`，需与后端约定对齐。

**路由与菜单**：`BasicLayout` 的侧边菜单由路由表的 `meta.title` 推导，新增页面只改 `src/router/routes.ts`，不需要同步维护菜单配置。兜底路由 `/:pathMatch(.*)*` 必须保持在路由表末位。

**组件引入**：Arco 组件由 `unplugin-vue-components` 自动按需引入，模板中直接写 `<a-button>` 即可，无需手动 import 或全量注册。自动生成的 `src/types/components.d.ts` 不纳入版本控制。

**主题定制**：Arco 变量只在 `src/styles/theme.less` 覆盖，不要散落到业务组件。颜色须用 hex 字面量，Arco 内部用 `color-palette()` 推导色阶，无法解析 `rgb()` 形式。

**鉴权**：`src/router/index.ts` 的 `beforeEach` 与 `request.ts` 的请求拦截器已留出 token 注入位置，接入实际鉴权方案时在这两处补全。

**构建产物**：`vue`、`vue-router`、`@arco-design/web-vue` 已拆为独立 chunk，改善版本迭代时的缓存命中率。
