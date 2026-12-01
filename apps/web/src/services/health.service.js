import { apiClient } from '@/lib/api-client'

export async function getApiHealth() {
  return await apiClient
    .get('/health')
    .then((response) => {
      return response.data
    })
    .catch((error) => {
      console.error(error)
      return {
        status: 'error',
        message: 'API is not available',
      }
    })
}
