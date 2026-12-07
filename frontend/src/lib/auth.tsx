import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, ApiError } from '../api'
import type { AuthUser } from '../api/types'
import { AuthContext } from './authContext'

const KEY = 'onpace-token'

/** Token lives in memory (state) and sessionStorage, so a reload keeps the session but closing the tab ends it. */
const read = () => {
  try { return sessionStorage.getItem(KEY) } catch { return null }
}
const write = (t: string | null) => {
  try { if (t) sessionStorage.setItem(KEY, t); else sessionStorage.removeItem(KEY) } catch { /* storage blocked: memory only */ }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(read)
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(() => read() !== null)

  const logout = useCallback(() => {
    write(null)
    setToken(null)
    setUser(null)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!token) return
    let live = true
    api.me(token)
      .then((u) => live && setUser(u))
      .catch((e) => { if (live && e instanceof ApiError && e.status === 401) logout() })
      .finally(() => live && setLoading(false))
    return () => { live = false }
  }, [token, logout])

  const login = useCallback(async (email: string, password: string) => {
    const { access_token } = await api.login(email, password)
    const u = await api.me(access_token)
    write(access_token)
    setToken(access_token)
    setUser(u)
    setLoading(false)
    return u
  }, [])

  const value = useMemo(() => ({ token, user, loading, login, logout }), [token, user, loading, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
