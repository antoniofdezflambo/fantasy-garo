import mongoose from 'mongoose'

export function getHealthStatus() {
  const isConnected = mongoose.connection.readyState === 1

  return {
    status: isConnected ? 'ok' : 'degraded',
    message: 'API is running',
    timestamp: new Date().toISOString(),
    database: isConnected ? 'connected' : 'disconnected',
  }
}
