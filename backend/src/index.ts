import dotenv from 'dotenv'
import app from './app'
import { connectDB } from './configs/db'

dotenv.config()

const port = process.env.PORT || 5000

connectDB()
  .then(() => {
    app
      .listen(port, () => {
        console.log(`Server is running on ${port}`)
      })
      .on('error', (err) => {
        console.error('❌ Server failed to start:', err)
      })
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err)
    process.exit(1)
  })
