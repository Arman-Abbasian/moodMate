import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { storage } from '@/utils/storage'
import axios from 'axios'
import { router } from 'expo-router'
import { setAuthState } from '@/utils/authManager'
import { API_BASE_URL } from '@/constants/baseUrl'

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: async (headers) => {
    const token = await storage.getItem('accessToken')
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
    headers.set('Content-Type', 'application/json')
    return headers
  },
})

export const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions)
  const requestUrl = typeof args === 'string' ? args : args?.url
  const isAuthEndpoint =
    requestUrl === 'auth/login' || requestUrl === 'auth/signup'

  if (result.error?.status === 401 && !isAuthEndpoint) {
    const refreshToken = await storage.getItem('refreshToken')

    if (refreshToken) {
      try {
        const res = await axios.post(
          `${API_BASE_URL}auth/refreshToken`,
          { refreshToken },
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          }
        )

        const payload = res.data?.data ?? res.data
        const newAccessToken = payload?.accessToken
        const newRefreshToken = payload?.refreshToken

        if (newAccessToken && newRefreshToken) {
          await storage.setItem('accessToken', newAccessToken)
          await storage.setItem('refreshToken', newRefreshToken)

          result = await rawBaseQuery(args, api, extraOptions)
        }
      } catch (err) {
        await storage.deleteItem('accessToken')
        await storage.deleteItem('refreshToken')
        setAuthState(false)
        router.replace('/auth/login')
      }
    } else {
      await storage.deleteItem('accessToken')
      await storage.deleteItem('refreshToken')
      setAuthState(false)
      router.replace('/auth/login')
    }
  }

  return result
}
