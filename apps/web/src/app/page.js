import { connection } from 'next/server'
import { getApiHealth } from '@/services/health.service'

export default async function HomePage() {
  await connection()
  const health = await getApiHealth()

  return (
    <main>
      <h1>API Health</h1>
      <p>{health.status}</p>
      <p>{health.message}</p>
      <p>{health.timestamp}</p>
      <p>Database: {health.database}</p>
    </main>
  )
}
