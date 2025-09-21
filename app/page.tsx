"use client"

import { useAuth } from "@/contexts/auth-context"
import LoginForm from "@/components/login-form"
import AdminDashboard from "@/components/admin-dashboard"
import UserTestPage from "@/components/user-test-page"

export default function HomePage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  if (user?.role === "admin") {
    return <AdminDashboard />
  }

  return <UserTestPage />
}
