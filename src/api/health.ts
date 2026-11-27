import { http } from '@/utils/request'

export interface HealthInfo {
  status: string
  timestamp: number
}

/**
 * 健康检查示例接口，用于验证 vite proxy 链路是否打通。
 * 实际请求地址为 ${VITE_API_BASE_URL}/health。
 */
export function fetchHealth() {
  return http<HealthInfo>({
    url: '/health',
    method: 'GET',
    skipErrorMessage: true,
  })
}
