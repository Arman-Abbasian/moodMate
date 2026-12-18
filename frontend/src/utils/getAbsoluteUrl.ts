import { API_BASE_URL } from '@/constants/baseUrl'

export const getAbsoluteUrl = (relativePath: string) => {
  return `${API_BASE_URL}${relativePath}`
}
