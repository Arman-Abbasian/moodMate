import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

let cachedPromise: Promise<typeof mongoose> | null = null

/**
 * Connect to MongoDB with connection caching so warm serverless invocations
 * reuse the existing Mongoose connection instead of opening a new socket.
 */
export const connectDB = async (): Promise<typeof mongoose> => {
  if (mongoose.connection.readyState === 1) {
    return mongoose
  }

  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) {
    throw new Error('MONGODB_URI environment variable is not defined')
  }

  if (!cachedPromise) {
    cachedPromise = mongoose.connect(mongoUri).then((conn) => {
      console.log('MongoDB connected successfully 🚀')
      return conn
    }).catch((err) => {
      cachedPromise = null
      throw err
    })
  }

  return cachedPromise
}
