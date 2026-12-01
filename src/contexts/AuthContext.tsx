import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { auth } from '../services/firebase/config'

export const ALLOWED_ADMIN_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || 'indiramuttamsetti@gmail.com'
).trim().toLowerCase()

interface AuthContextType {
  user: User | null
  isAdmin: boolean
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      const userEmail = u?.email?.trim().toLowerCase()
      if (u && userEmail && userEmail === ALLOWED_ADMIN_EMAIL) {
        setUser(u)
        setIsAdmin(true)
      } else {
        if (u) {
          await firebaseSignOut(auth).catch(() => {})
        }
        setUser(null)
        setIsAdmin(false)
      }
      setLoading(false)
    })
    return unsub
  }, [])

  const signIn = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (normalizedEmail !== ALLOWED_ADMIN_EMAIL) {
      throw new Error('UNAUTHORIZED_EMAIL')
    }

    const cred = await signInWithEmailAndPassword(auth, normalizedEmail, password)
    const authedEmail = cred.user.email?.trim().toLowerCase()
    if (!authedEmail || authedEmail !== ALLOWED_ADMIN_EMAIL) {
      await firebaseSignOut(auth)
      setUser(null)
      setIsAdmin(false)
      throw new Error('UNAUTHORIZED_EMAIL')
    }

    setUser(cred.user)
    setIsAdmin(true)
  }

  const signOut = async () => {
    await firebaseSignOut(auth)
    setUser(null)
    setIsAdmin(false)
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
