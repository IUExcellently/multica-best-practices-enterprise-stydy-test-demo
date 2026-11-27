import { Message } from '@arco-design/web-vue'
import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios'

/** 后端统一响应结构，字段名需与服务端约定保持一致 */
export interface ApiResult<T = unknown> {
  code: number
  message: string
  data: T
}

/** 业务成功码，与后端约定 */
const SUCCESS_CODE = 0

/** 扩展配置：允许单个请求跳过全局错误提示，自行处理异常 */
export interface RequestConfig extends AxiosRequestConfig {
  skipErrorMessage?: boolean
}

const request: AxiosInstance = axios.create({
  // 走 VITE_API_BASE_URL 前缀，开发环境由 vite proxy 转发，生产环境由网关转发
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json;charset=utf-8',
  },
})

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // token 存取方式按项目实际鉴权方案调整，这里只保留注入位置
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

request.interceptors.response.use(
  (response) => {
    // 文件流等非标准响应直接透传，不做业务码校验
    if (response.config.responseType === 'blob') {
      return response
    }

    const result = response.data as ApiResult
    const skipErrorMessage = (response.config as RequestConfig).skipErrorMessage

    if (result?.code !== SUCCESS_CODE) {
      const message = result?.message || '请求失败'
      if (!skipErrorMessage) {
        Message.error(message)
      }
      return Promise.reject(new Error(message))
    }

    return response
  },
  (error) => {
    const skipErrorMessage = (error.config as RequestConfig | undefined)
      ?.skipErrorMessage

    let message = '网络异常，请稍后重试'
    if (error.response) {
      const statusTextMap: Record<number, string> = {
        400: '请求参数有误',
        401: '登录状态已失效，请重新登录',
        403: '没有访问权限',
        404: '请求的资源不存在',
        500: '服务器内部错误',
        502: '网关异常',
        503: '服务暂不可用',
      }
      message = statusTextMap[error.response.status] || `请求错误 ${error.response.status}`
    } else if (error.code === 'ECONNABORTED') {
      message = '请求超时，请稍后重试'
    }

    if (!skipErrorMessage) {
      Message.error(message)
    }
    return Promise.reject(error)
  },
)

/** 业务层只关心 data，统一在此解包，避免每处都写 res.data.data */
export async function http<T = unknown>(config: RequestConfig): Promise<T> {
  const response = await request.request<ApiResult<T>>(config)
  return response.data.data
}

export default request
