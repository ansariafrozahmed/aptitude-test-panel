import { users, type User } from "@/data/credentials"

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

export const authenticateUser = (email: string, password: string): User | null => {
  const user = users.find((u) => u.email === email && u.password === password)
  return user || null
}

export const isAdmin = (user: User | null): boolean => {
  return user?.role === "admin"
}

export const getUserRole = (user: User | null): string => {
  return user?.role || ""
}
