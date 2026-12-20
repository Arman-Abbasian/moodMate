import serverless from 'serverless-http'
import app from './app'
import { connectDB } from './configs/db'

const serverlessHandler = serverless(app)

/**
 * Netlify Function handler wrapping the Express app with cached MongoDB connection.
 */
export const handler = async (event: any, context: any) => {
  context.callbackWaitsForEmptyEventLoop = false
  await connectDB()
  return serverlessHandler(event, context)
}
