import { createContext, useContext } from 'react'
import type { AuthUser } from '../api/types'

export type AuthValue = {
  token: string | null
  user: AuthUser | null
  /** True while a stored token is being checked against /auth/me. */
  loading: boolean
  login: (email: string, password: string) => Promise<AuthUser>
  logout: () => void
}
export const AuthContext = createContext<AuthValue | null>(null)

export function useAuth(): AuthValue {
  const v = useContext(AuthContext)
  if (!v) throw new Error('useAuth must be used inside <AuthProvider>')
  return v
}
