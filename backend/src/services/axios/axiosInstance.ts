import axios from 'axios'

const app = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
})

app.interceptors.request.use((config) => {
  const token = process.env.HUGGINGFACE_API_TOKEN
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default app
