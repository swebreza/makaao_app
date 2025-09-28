import LoginScreen from '@/app/screens/auth/LoginScreen'
import { useAuth } from '@/contexts/AuthContext'
import { router } from 'expo-router'
import React, { useEffect } from 'react'

export default function Index() {
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && user) {
      // User is authenticated, redirect to main app
      router.replace('../(tabs)/')
    }
  }, [user, loading])

  if (loading) {
    // Show loading screen or return null
    return null
  }

  if (!user) {
    // Show login screen
    return <LoginScreen />
  }

  // This shouldn't be reached due to useEffect redirect
  return null
}
