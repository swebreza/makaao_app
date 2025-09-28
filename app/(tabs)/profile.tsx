import { COLORS } from '@/constants/makkaoTheme'
import { useAuth } from '@/contexts/AuthContext'
import { router } from 'expo-router'
import React from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import {
  Avatar,
  Card,
  Divider,
  IconButton,
  List,
  Text,
  useTheme,
} from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProfileScreen() {
  const theme = useTheme()
  const { user, signOut } = useAuth()

  const handleEditProfile = () => {
    router.push('../screens/profile/edit')
  }

  const handleSettings = () => {
    router.push('../screens/profile/settings')
  }

  const handleApplications = () => {
    router.push('/(tabs)/explore')
  }

  const handleNotifications = () => {
    router.push('../screens/profile/notifications')
  }

  const handleHelp = () => {
    router.push('../screens/profile/help')
  }

  const handleSignOut = async () => {
    try {
      console.log('Sign out button pressed')
      await signOut()
      console.log('Sign out completed')
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView className='flex-1'>
        {/* Header */}
        <View className='flex-row items-center justify-between p-4'>
          <Text
            variant='headlineSmall'
            className='font-bold'
            style={{ color: theme.colors.onSurface }}
          >
            Profile
          </Text>
          <IconButton
            icon='cog'
            size={24}
            onPress={handleSettings}
            iconColor={theme.colors.onSurface}
          />
        </View>

        {/* Profile Card */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='items-center py-6'>
            <Avatar.Text
              size={80}
              label={user?.displayName?.charAt(0) || 'U'}
              style={{ backgroundColor: COLORS.primary, marginBottom: 16 }}
              labelStyle={{ color: COLORS.textInverse, fontSize: 32 }}
            />
            <Text
              variant='headlineSmall'
              className='font-bold mb-1'
              style={{ color: theme.colors.onSurface }}
            >
              {user?.displayName || 'Demo User'}
            </Text>
            <Text
              variant='bodyMedium'
              className='mb-4'
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              {user?.email || 'demo@makkao.com'}
            </Text>
            <TouchableOpacity
              onPress={handleEditProfile}
              className='bg-gray-100 px-4 py-2 rounded-full'
            >
              <Text
                variant='bodyMedium'
                style={{ color: COLORS.primary, fontWeight: '500' }}
              >
                Edit Profile
              </Text>
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Stats */}
        <View className='flex-row mx-4 mb-6'>
          <View className='flex-1 bg-white rounded-xl p-4 mr-2 shadow-sm'>
            <Text
              variant='headlineMedium'
              className='font-bold text-center'
              style={{ color: COLORS.primary }}
            >
              12
            </Text>
            <Text
              variant='bodyMedium'
              className='text-center'
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              Applications
            </Text>
          </View>
          <View className='flex-1 bg-white rounded-xl p-4 ml-2 shadow-sm'>
            <Text
              variant='headlineMedium'
              className='font-bold text-center'
              style={{ color: COLORS.accent }}
            >
              3
            </Text>
            <Text
              variant='bodyMedium'
              className='text-center'
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              Interviews
            </Text>
          </View>
        </View>

        {/* Menu Items */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <List.Item
            title='My Applications'
            description='View and manage your job applications'
            left={(props) => <List.Icon {...props} icon='briefcase-outline' />}
            right={(props) => <List.Icon {...props} icon='chevron-right' />}
            onPress={handleApplications}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          />
          <Divider />
          <List.Item
            title='Notifications'
            description='Manage your notification preferences'
            left={(props) => <List.Icon {...props} icon='bell-outline' />}
            right={(props) => <List.Icon {...props} icon='chevron-right' />}
            onPress={handleNotifications}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          />
          <Divider />
          <List.Item
            title='Settings'
            description='App preferences and account settings'
            left={(props) => <List.Icon {...props} icon='cog-outline' />}
            right={(props) => <List.Icon {...props} icon='chevron-right' />}
            onPress={handleSettings}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          />
          <Divider />
          <List.Item
            title='Help & Support'
            description='Get help and contact support'
            left={(props) => (
              <List.Icon {...props} icon='help-circle-outline' />
            )}
            right={(props) => <List.Icon {...props} icon='chevron-right' />}
            onPress={handleHelp}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          />
        </Card>

        {/* Sign Out */}
        <View className='mx-4 mb-8'>
          <TouchableOpacity
            onPress={handleSignOut}
            className='bg-red-50 rounded-xl p-4 border border-red-200'
          >
            <View className='flex-row items-center justify-center'>
              <IconButton
                icon='logout'
                size={20}
                iconColor={COLORS.error}
                style={{ margin: 0, marginRight: 8 }}
              />
              <Text
                variant='bodyLarge'
                style={{ color: COLORS.error, fontWeight: '500' }}
              >
                Sign Out
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
