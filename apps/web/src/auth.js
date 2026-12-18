import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'

import { registerUser } from '@/services/auth.service'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async signIn({ user, profile }) {
      if (!profile.email_verified) return false
      
      try {
        const apiUser = await registerUser({ email: user.email, name: user.name, image: user.image })
        user.id = apiUser.id

        return true
      } catch (error) {
        console.error('Error registering user:', error.response?.status, error.message)
        return false
      }      
    },
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id
      }


      return token
    },
    async session({ session, token }) {
      session.user.id = token.userId
      
      return session
    },
  },
})