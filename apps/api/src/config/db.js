import mongoose from 'mongoose'
import { mongodbUri } from './env.js'
import { logger } from './logger.js'

export const connectDB = async () => {
  try {
    await mongoose.connect(mongodbUri.uri)
    logger.info('MongoDB connected:', mongoose.connection.name)
  } catch (error) {
    logger.error('Error connecting to MongoDB:', error)
    process.exit(1)
  }
}
