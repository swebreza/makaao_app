import { COLORS } from '@/constants/makkaoTheme'
import { useAuth } from '@/contexts/AuthContext'
import React from 'react'
import { Alert, View } from 'react-native'
import { ActivityIndicator, Button, Text } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function LoginScreen() {
  const { signInWithGoogle, loading, error, clearError } = useAuth()

  const handleGoogleSignIn = async () => {
    try {
      clearError()
      await signInWithGoogle()
    } catch (error: any) {
      Alert.alert('Sign In Error', error.message || 'Failed to sign in')
    }
  }

  return (
    <SafeAreaView className='flex-1 bg-white'>
      <View className='flex-1 px-6 justify-between'>
        {/* Header Section */}
        <View className='items-center mt-12'>
          <View className='items-center mb-6'>
            <Text className='text-4xl font-bold text-gray-900 tracking-wider'>
              MAKAAO
            </Text>
            <View className='w-16 h-1 bg-yellow-400 mt-1' />
          </View>

          <Text
            variant='headlineSmall'
            className='text-center mb-2 font-bold'
            style={{ color: COLORS.text }}
          >
            Welcome to Makkao
          </Text>
          <Text
            variant='bodyLarge'
            className='text-center leading-6 px-4'
            style={{ color: COLORS.textSecondary }}
          >
            Find your perfect job with our intelligent job search platform
          </Text>
        </View>

        {/* Illustration Section */}
        <View className='items-center flex-1 justify-center'>
          <View className='w-32 h-32 bg-gray-100 rounded-full items-center justify-center mb-6 shadow-md'>
            <Text className='text-6xl'>👷‍♂️</Text>
          </View>
          <Text
            variant='bodyLarge'
            className='text-center px-6 leading-6'
            style={{ color: COLORS.textSecondary }}
          >
            Join thousands of workers finding their dream jobs
          </Text>
        </View>

        {/* Sign In Section */}
        <View className='mb-8'>
          <Button
            mode='contained'
            onPress={handleGoogleSignIn}
            loading={loading}
            disabled={loading}
            buttonColor={COLORS.primary}
            className='rounded-full shadow-sm'
            contentStyle={{ height: 56, paddingHorizontal: 24 }}
            labelStyle={{
              fontSize: 16,
              fontWeight: '600',
              color: COLORS.textInverse,
              textTransform: 'none',
            }}
            icon='google'
          >
            {loading ? 'Signing In...' : 'Continue with Google'}
          </Button>

          {error && (
            <View className='bg-red-50 rounded-xl p-4 mt-4 border-l-4 border-red-500'>
              <Text
                variant='bodyMedium'
                className='text-center'
                style={{ color: COLORS.error }}
              >
                {error}
              </Text>
            </View>
          )}

          {loading && (
            <View className='items-center mt-4'>
              <View className='flex-row items-center justify-center mb-2'>
                <ActivityIndicator
                  size='small'
                  color={COLORS.accent}
                  className='mr-2'
                />
                <Text
                  variant='bodyMedium'
                  style={{ color: COLORS.textSecondary }}
                >
                  Connecting to Google...
                </Text>
              </View>
              <Text
                variant='bodySmall'
                className='text-center px-4'
                style={{ color: COLORS.textSecondary }}
              >
                This may take a few moments
              </Text>
            </View>
          )}
        </View>

        {/* Footer */}
        <View className='items-center mb-6 px-4'>
          <Text
            variant='bodySmall'
            className='text-center leading-5'
            style={{ color: COLORS.textSecondary }}
          >
            By continuing, you agree to our{' '}
            <Text style={{ color: COLORS.text, fontWeight: '500' }}>
              Terms of Service
            </Text>{' '}
            and{' '}
            <Text style={{ color: COLORS.text, fontWeight: '500' }}>
              Privacy Policy
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  )
}
