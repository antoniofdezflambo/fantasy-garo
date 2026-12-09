import mongoose from 'mongoose'
import { mongodbUri } from './env.js'

export const connectDB = async () => {
  try {
    await mongoose.connect(mongodbUri.uri)

    console.log('MongoDB connected:', mongoose.connection.name)
  } catch (error) {
    console.error('Error connecting to MongoDB:', error)
    process.exit(1)
  }
}
