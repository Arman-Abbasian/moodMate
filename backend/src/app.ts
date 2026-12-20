import './configs/loadEnv'
import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import moodRoutes from './routes/mood'
import path from 'path'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth'
import { authenticateToken } from './middlewares/token/authenticateToken'

const app = express()

// Normalize direct Netlify Function invocation paths so Express routes work uniformly.
app.use((req: Request, _res: Response, next: NextFunction) => {
  const fnPrefix = '/.netlify/functions/api'
  if (req.url.startsWith(fnPrefix)) {
    const rest = req.url.slice(fnPrefix.length)
    req.url = rest.startsWith('/api') ? rest : `/api${rest.startsWith('/') ? rest : `/${rest}`}`
  }
  next()
})

// Middlewares
app.use(cors())
app.use(express.json())
app.use('/api/static', express.static(path.join(__dirname, '..', 'public')))
app.use(cookieParser())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/mood', authenticateToken, moodRoutes)

// 404 Handler
app.use((_req, res) => {
  res.status(404).json({ error: 'route not found' })
})

// Error Handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ error: 'some thing went wrong' })
})

export default app
