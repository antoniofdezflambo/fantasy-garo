import { apiClient } from '@/lib/api-client'

export async function registerUser({ email, name, image }) {
  const response = await apiClient.post('/internal/auth/sign-in',
    { email, name, image },
    { headers: { 'x-internal-key': process.env.INTERNAL_API_KEY } }
  )
  
  return response.data
}