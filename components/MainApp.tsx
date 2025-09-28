import { useAuth } from '@/contexts/AuthContext'
import { Stack } from 'expo-router'
import React from 'react'

export default function MainApp() {
  const { user } = useAuth()

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {user ? (
        // Authenticated user - show main app
        <>
          <Stack.Screen name='(tabs)' />
          <Stack.Screen
            name='screens/listening'
            options={{ headerShown: false, presentation: 'modal' }}
          />
          <Stack.Screen
            name='screens/results'
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name='screens/job-details'
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name='screens/apply-confirmation'
            options={{ headerShown: false, presentation: 'modal' }}
          />
        </>
      ) : (
        // Unauthenticated user - show login
        <Stack.Screen name='screens/auth/login' />
      )}
    </Stack>
  )
}
