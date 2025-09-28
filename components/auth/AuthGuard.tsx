import { COLORS, SPACING, TYPOGRAPHY } from '@/constants/makkaoTheme'
import { useAuth } from '@/contexts/AuthContext'
import React, { ReactNode } from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

interface AuthGuardProps {
  children: ReactNode
  fallback?: ReactNode
}

export default function AuthGuard({ children, fallback }: AuthGuardProps) {
  const { user, loading } = useAuth()

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size='large'
          color={COLORS.accent}
          style={styles.spinner}
        />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    )
  }

  // Show login screen if user is not authenticated
  if (!user) {
    return fallback || null
  }

  // Show protected content if user is authenticated
  return <>{children}</>
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  spinner: {
    marginBottom: SPACING.md,
  },
  loadingText: {
    fontSize: TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
  },
})
