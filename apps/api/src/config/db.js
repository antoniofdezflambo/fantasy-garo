import mongoose from 'mongoose'
import { mongodbUri } from './env.js'
import { logger } from './logger.js'

export const connectDB = async () => {
  try {
    await mongoose.connect(mongodbUri.uri)
    logger.info({ db: mongoose.connection.name }, 'MongoDB connected')
  } catch (error) {
    logger.error({ err: error }, 'Error connecting to MongoDB')
    process.exit(1)
  }
}
