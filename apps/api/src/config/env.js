export const env = {
  port: process.env.PORT || 4000,
}

export const mongodbUri = {
  uri: process.env.MONGODB_URI,
}

if (!mongodbUri.uri) {
  throw new Error('MONGODB_URI is not defined in the environment variables')
}
