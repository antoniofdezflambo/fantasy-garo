import { Suspense } from 'react'
import { connection } from 'next/server'
import { getApiHealth } from '@/services/health.service'
import { auth, signIn, signOut } from '@/auth'

export default async function HomePage() {

  async function HealthStatus() {
    await connection()
    const health = await getApiHealth()

    return (
      <div>
        <h1>API Health</h1>
        <p>{health.status}</p>
        <p>{health.message}</p>
        <p>{health.timestamp}</p>
        <p>Database: {health.database}</p>
      </div>
    )
  }

  async function AuthStatus() {
    const session = await auth()
    
    return (
      <>
        {session && (
          <div>
            <p>Welcome, {session.user.email}!</p>
            <form action={async () => {'use server'; await signOut();}}>
              <button type="submit" style={{ backgroundColor: 'white', border: '1px solid #ccc', padding: '10px 20px', color: 'black', cursor: 'pointer', borderRadius: '4px' }}>Sign Out</button>
            </form>
          </div>
        )}

        {!session && (
          <div>
            <form action={async () => {'use server'; await signIn('google');}}>
              <input type="hidden" name="provider" value="google" />
              <button type="submit" style={{ backgroundColor: 'white', border: '1px solid #ccc', padding: '10px 20px', color: 'black', cursor: 'pointer', borderRadius: '4px' }}>
                Sign In with Google
              </button>
            </form>
          </div>
        )}
      </>
    )
  }

  return (
    <main>
      <Suspense fallback={<p>Cargando...</p>}>
        <HealthStatus />
      </Suspense>
      <Suspense fallback={<p>Cargando...</p>}>
        <AuthStatus />
      </Suspense>
    </main>
  )
}
