export const env = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  internalApiKey: process.env.INTERNAL_API_KEY || 'default-internal-api-key',
}

export const mongodbUri = {
  uri: process.env.MONGODB_URI,
}

if (!mongodbUri.uri) {
  throw new Error('MONGODB_URI is not defined in the environment variables')
}

if (!env.internalApiKey) {
  throw new Error('INTERNAL_API_KEY is not defined in the environment variables')
}