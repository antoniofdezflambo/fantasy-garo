import { getHealthStatus } from '../services/health.service.js'

export function getHealth(req, res) {
  const healthStatus = getHealthStatus()
  
  res.status(healthStatus.status === 'ok' ? 200 : 503).json(healthStatus)
}

