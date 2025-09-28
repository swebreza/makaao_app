import { router } from 'expo-router'
import React, { useState } from 'react'
import { TouchableOpacity, View } from 'react-native'
import {
  Avatar,
  Button,
  Card,
  IconButton,
  Switch,
  Text,
  useTheme,
} from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ApplyConfirmationScreen() {
  const theme = useTheme()
  const [includeVoiceNote, setIncludeVoiceNote] = useState(false)
  const [isRecording, setIsRecording] = useState(false)

  // Mock user profile data
  const userProfile = {
    name: 'John Smith',
    phone: '+1 (555) 123-4567',
    city: 'New York, NY',
    experience: 'Construction Worker with 3 years experience',
    skills: ['Safety Certified', 'Heavy Machinery', 'Team Leadership'],
    profileImage: '👤',
  }

  const handleConfirmApply = () => {
    // In real app, this would submit the application
    router.push('../(tabs)/explore')
  }

  const handleBack = () => {
    router.back()
  }

  const handleRecordVoiceNote = () => {
    setIsRecording(!isRecording)
    // In real app, this would start/stop voice recording
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View className='flex-row items-center p-4'>
        <IconButton icon='arrow-left' onPress={handleBack} />
        <Text
          variant='headlineSmall'
          className='font-bold flex-1'
          style={{ color: theme.colors.onSurface }}
        >
          Confirm Application
        </Text>
      </View>

      <View className='flex-1 p-4'>
        {/* Confirmation Message */}
        <Card className='mb-6 shadow-lg'>
          <Card.Content className='p-6 items-center'>
            <Avatar.Icon size={80} icon='send' className='bg-blue-500 mb-4' />
            <Text
              variant='headlineSmall'
              className='text-center mb-2 font-bold'
              style={{ color: theme.colors.primary }}
            >
              Send your profile to Employer?
            </Text>
            <Text
              variant='bodyLarge'
              className='text-center'
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              Your profile will be shared with BuildCorp Ltd for the
              Construction Worker position.
            </Text>
          </Card.Content>
        </Card>

        {/* Profile Preview */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <Text
              variant='titleLarge'
              className='mb-4 font-bold'
              style={{ color: theme.colors.onSurface }}
            >
              Your Profile Preview
            </Text>

            <View className='flex-row items-start mb-4'>
              <Avatar.Text
                size={60}
                label={userProfile.profileImage}
                className='bg-purple-500 mr-4'
              />
              <View className='flex-1'>
                <Text
                  variant='titleLarge'
                  className='font-bold mb-1'
                  style={{ color: theme.colors.onSurface }}
                >
                  {userProfile.name}
                </Text>
                <Text
                  variant='bodyMedium'
                  className='mb-1'
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  📱 {userProfile.phone}
                </Text>
                <Text
                  variant='bodyMedium'
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  📍 {userProfile.city}
                </Text>
              </View>
            </View>

            <View className='mb-4'>
              <Text
                variant='titleMedium'
                className='font-semibold mb-2'
                style={{ color: theme.colors.onSurface }}
              >
                Experience
              </Text>
              <Text
                variant='bodyMedium'
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                {userProfile.experience}
              </Text>
            </View>

            <View>
              <Text
                variant='titleMedium'
                className='font-semibold mb-2'
                style={{ color: theme.colors.onSurface }}
              >
                Key Skills
              </Text>
              <View className='flex-row flex-wrap gap-2'>
                {userProfile.skills.map((skill, index) => (
                  <View
                    key={index}
                    className='bg-blue-100 px-3 py-1 rounded-full'
                  >
                    <Text
                      variant='bodySmall'
                      style={{ color: theme.colors.primary }}
                    >
                      {skill}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Voice Note Option */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <View className='flex-row items-center justify-between mb-4'>
              <View className='flex-1'>
                <Text
                  variant='titleMedium'
                  className='font-semibold mb-1'
                  style={{ color: theme.colors.onSurface }}
                >
                  Add Voice Note (Optional)
                </Text>
                <Text
                  variant='bodyMedium'
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  Record a brief message to introduce yourself
                </Text>
              </View>
              <Switch
                value={includeVoiceNote}
                onValueChange={setIncludeVoiceNote}
              />
            </View>

            {includeVoiceNote && (
              <View className='bg-gray-50 p-4 rounded-lg'>
                <TouchableOpacity
                  onPress={handleRecordVoiceNote}
                  className='items-center'
                >
                  <View
                    className={`w-16 h-16 rounded-full items-center justify-center mb-3 ${
                      isRecording ? 'bg-red-500' : 'bg-blue-500'
                    }`}
                  >
                    <Text className='text-white text-2xl'>
                      {isRecording ? '⏹️' : '🎤'}
                    </Text>
                  </View>
                  <Text
                    variant='bodyMedium'
                    className='font-semibold'
                    style={{ color: theme.colors.primary }}
                  >
                    {isRecording ? 'Stop Recording' : 'Tap to Record'}
                  </Text>
                  <Text
                    variant='bodySmall'
                    style={{ color: theme.colors.onSurfaceVariant }}
                  >
                    {isRecording ? 'Recording...' : 'Max 30 seconds'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </Card.Content>
        </Card>

        {/* Job Summary */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <Text
              variant='titleMedium'
              className='font-semibold mb-3'
              style={{ color: theme.colors.onSurface }}
            >
              Applying for:
            </Text>
            <View className='bg-blue-50 p-3 rounded-lg'>
              <Text
                variant='titleMedium'
                className='font-bold mb-1'
                style={{ color: theme.colors.primary }}
              >
                Construction Worker
              </Text>
              <Text
                variant='bodyMedium'
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                BuildCorp Ltd • $25-30/hour • Downtown
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Action Buttons */}
      <View className='p-4 gap-3'>
        <Button
          mode='contained'
          onPress={handleConfirmApply}
          className='py-3'
          style={{ backgroundColor: theme.colors.primary }}
          contentStyle={{ height: 50 }}
          icon='send'
        >
          Confirm Apply
        </Button>

        <Button mode='outlined' onPress={handleBack} className='py-3'>
          Cancel
        </Button>
      </View>
    </SafeAreaView>
  )
}
