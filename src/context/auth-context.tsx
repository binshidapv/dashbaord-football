"use client"
import { createContext, useContext, useEffect, useState } from "react"
import { apiFetch } from "@/lib/api"

type User = {
  id: string
  name: string
  email: string
  profilePicture: string | null
  currentOrganization: string | null
}

type AuthContextType = {
  user: User | null
  organizationId: string | null
  isLoading: boolean
  refetch: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  organizationId: null,
  isLoading: true,
  refetch: async () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchUser = async () => {
    try {
      const data = await apiFetch("/user/current")
      const attrs = data?.data?.attributes
      const orgId = data?.data?.relationships?.currentOrganization?.data?.id
      setUser({
        id: data?.data?.id,
        name: attrs?.name,
        email: attrs?.email,
        profilePicture: attrs?.profilePicture || null,
        currentOrganization: orgId || null,
      })
    } catch {
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        organizationId: user?.currentOrganization || null,
        isLoading,
        refetch: fetchUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
