import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper'
import 'react-native-reanimated'
import '../global.css'

import { AuthProvider } from '@/contexts/AuthContext'
import {
  ThemeProvider as AppThemeProvider,
  useAppTheme,
} from '@/contexts/ThemeContext'

export const unstable_settings = {
  anchor: '(tabs)',
}

function RootLayoutContent() {
  const { isDark } = useAppTheme()

  return (
    <PaperProvider theme={isDark ? MD3DarkTheme : MD3LightTheme}>
      <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name='index' options={{ headerShown: false }} />
          <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
          <Stack.Screen
            name='modal'
            options={{ presentation: 'modal', title: 'Modal' }}
          />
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
          <Stack.Screen
            name='screens/profile/settings'
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name='screens/profile/edit'
            options={{ headerShown: false }}
          />
        </Stack>
        <StatusBar style='inverted' />
      </ThemeProvider>
    </PaperProvider>
  )
}

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <AuthProvider>
        <RootLayoutContent />
      </AuthProvider>
    </AppThemeProvider>
  )
}
