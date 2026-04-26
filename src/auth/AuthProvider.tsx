import React, { createContext, useEffect, useMemo, useState } from 'react'
import type { User } from 'firebase/auth'
import { onIdTokenChanged, signOut as fbSignOut } from 'firebase/auth'
import { auth } from '../lib/firebase'

const TOKEN_STORAGE_KEY = 'firebaseIdToken'

type AuthContextValue = {
  user: User | null
  idToken: string | null
  loading: boolean
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(auth.currentUser)
  const [idToken, setIdToken] = useState<string | null>(() => {
    return localStorage.getItem(TOKEN_STORAGE_KEY)
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onIdTokenChanged(auth, async (nextUser) => {
      setUser(nextUser)
      if (!nextUser) {
        localStorage.removeItem(TOKEN_STORAGE_KEY)
        setIdToken(null)
        setLoading(false)
        return
      }

      const token = await nextUser.getIdToken()
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
      setIdToken(token)
      setLoading(false)
    })

    return () => unsub()
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      idToken,
      loading,
      signOut: async () => {
        await fbSignOut(auth)
      },
    }),
    [user, idToken, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

