import mongoose from 'mongoose'

export function getHealthStatus() {
  const connection = mongoose.connection.readyState

  return {
    status: connection ? 'ok' : 'degraded',
    message: 'API is running',
    timestamp: new Date().toISOString(),
    database: connection ? 'connected' : 'disconnected'
  }
}
