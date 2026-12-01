import { getHealthStatus } from '../services/health.service.js';

export function getHealth(req, res) {
  const healthStatus = getHealthStatus();
  res.json(healthStatus);
}