import axios from 'axios'

export const apiClient = axios.create({
  baseURL: process.env.API_URL,
  timeout: 10000,
  validateStatus: (status) => status === 200 || status === 503,
})
