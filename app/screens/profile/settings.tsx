import { COLORS } from '@/constants/makkaoTheme'
import { router } from 'expo-router'
import React from 'react'
import { ScrollView, Switch, View } from 'react-native'
import {
  Card,
  Divider,
  IconButton,
  List,
  Text,
  useTheme,
} from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function SettingsScreen() {
  const theme = useTheme()
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true)
  const [darkModeEnabled, setDarkModeEnabled] = React.useState(false)
  const [locationEnabled, setLocationEnabled] = React.useState(true)

  const handleBack = () => {
    router.back()
  }

  const handleAccountSettings = () => {
    router.push('../screens/profile/account')
  }

  const handlePrivacySettings = () => {
    router.push('../screens/profile/privacy')
  }

  const handleNotificationSettings = () => {
    router.push('../screens/profile/notifications')
  }

  const handleAbout = () => {
    router.push('../screens/profile/about')
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView className='flex-1'>
        {/* Header */}
        <View className='flex-row items-center justify-between p-4'>
          <View className='flex-row items-center'>
            <IconButton
              icon='arrow-left'
              size={24}
              onPress={handleBack}
              iconColor={theme.colors.onSurface}
            />
            <Text
              variant='headlineSmall'
              className='font-bold ml-2'
              style={{ color: theme.colors.onSurface }}
            >
              Settings
            </Text>
          </View>
        </View>

        {/* Account Settings */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='p-0'>
            <Text
              variant='titleMedium'
              className='font-semibold px-4 pt-4 pb-2'
              style={{ color: theme.colors.onSurface }}
            >
              Account
            </Text>
            <List.Item
              title='Account Settings'
              description='Manage your account information'
              left={(props) => <List.Icon {...props} icon='account-outline' />}
              right={(props) => <List.Icon {...props} icon='chevron-right' />}
              onPress={handleAccountSettings}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
            <Divider />
            <List.Item
              title='Privacy & Security'
              description='Control your privacy settings'
              left={(props) => <List.Icon {...props} icon='shield-outline' />}
              right={(props) => <List.Icon {...props} icon='chevron-right' />}
              onPress={handlePrivacySettings}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
          </Card.Content>
        </Card>

        {/* App Preferences */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='p-0'>
            <Text
              variant='titleMedium'
              className='font-semibold px-4 pt-4 pb-2'
              style={{ color: theme.colors.onSurface }}
            >
              App Preferences
            </Text>
            <List.Item
              title='Notifications'
              description='Push notifications and alerts'
              left={(props) => <List.Icon {...props} icon='bell-outline' />}
              right={() => (
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  trackColor={{ false: '#E5E7EB', true: COLORS.primary }}
                  thumbColor={
                    notificationsEnabled ? COLORS.textInverse : '#F3F4F6'
                  }
                />
              )}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
            <Divider />
            <List.Item
              title='Dark Mode'
              description='Switch between light and dark themes'
              left={(props) => <List.Icon {...props} icon='theme-light-dark' />}
              right={() => (
                <Switch
                  value={darkModeEnabled}
                  onValueChange={setDarkModeEnabled}
                  trackColor={{ false: '#E5E7EB', true: COLORS.primary }}
                  thumbColor={darkModeEnabled ? COLORS.textInverse : '#F3F4F6'}
                />
              )}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
            <Divider />
            <List.Item
              title='Location Services'
              description='Allow location access for job searches'
              left={(props) => (
                <List.Icon {...props} icon='map-marker-outline' />
              )}
              right={() => (
                <Switch
                  value={locationEnabled}
                  onValueChange={setLocationEnabled}
                  trackColor={{ false: '#E5E7EB', true: COLORS.primary }}
                  thumbColor={locationEnabled ? COLORS.textInverse : '#F3F4F6'}
                />
              )}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
          </Card.Content>
        </Card>

        {/* Support */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='p-0'>
            <Text
              variant='titleMedium'
              className='font-semibold px-4 pt-4 pb-2'
              style={{ color: theme.colors.onSurface }}
            >
              Support
            </Text>
            <List.Item
              title='Help Center'
              description='Get help and find answers'
              left={(props) => (
                <List.Icon {...props} icon='help-circle-outline' />
              )}
              right={(props) => <List.Icon {...props} icon='chevron-right' />}
              onPress={handleNotificationSettings}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
            <Divider />
            <List.Item
              title='Contact Support'
              description='Get in touch with our team'
              left={(props) => <List.Icon {...props} icon='message-outline' />}
              right={(props) => <List.Icon {...props} icon='chevron-right' />}
              onPress={handleNotificationSettings}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
            <Divider />
            <List.Item
              title='About Makkao'
              description='App version and information'
              left={(props) => (
                <List.Icon {...props} icon='information-outline' />
              )}
              right={(props) => <List.Icon {...props} icon='chevron-right' />}
              onPress={handleAbout}
              titleStyle={{ color: theme.colors.onSurface }}
              descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
            />
          </Card.Content>
        </Card>

        {/* App Version */}
        <View className='items-center py-4'>
          <Text
            variant='bodySmall'
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            Makkao v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
