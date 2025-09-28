import { COLORS } from '@/constants/makkaoTheme'
import { useAuth } from '@/contexts/AuthContext'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { ScrollView, View } from 'react-native'
import {
  Avatar,
  Button,
  Card,
  IconButton,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function EditProfileScreen() {
  const theme = useTheme()
  const { user } = useAuth()

  const [displayName, setDisplayName] = useState(user?.displayName || '')
  const [email, setEmail] = useState(user?.email || '')
  const [phone, setPhone] = useState('+1 (555) 123-4567')
  const [location, setLocation] = useState('New York, NY')
  const [bio, setBio] = useState(
    'Experienced professional looking for new opportunities'
  )

  const handleBack = () => {
    router.back()
  }

  const handleSave = () => {
    // In a real app, this would update the user profile
    console.log('Saving profile:', { displayName, email, phone, location, bio })
    router.back()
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
              Edit Profile
            </Text>
          </View>
          <Button
            mode='contained'
            onPress={handleSave}
            buttonColor={COLORS.primary}
            textColor={COLORS.textInverse}
            className='rounded-full'
          >
            Save
          </Button>
        </View>

        {/* Profile Photo */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='items-center py-6'>
            <Avatar.Text
              size={100}
              label={displayName.charAt(0) || 'U'}
              style={{ backgroundColor: COLORS.primary, marginBottom: 16 }}
              labelStyle={{ color: COLORS.textInverse, fontSize: 40 }}
            />
            <Button
              mode='outlined'
              onPress={() => {}}
              textColor={COLORS.primary}
              className='rounded-full border-gray-300'
            >
              Change Photo
            </Button>
          </Card.Content>
        </Card>

        {/* Personal Information */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='p-4'>
            <Text
              variant='titleMedium'
              className='font-semibold mb-4'
              style={{ color: theme.colors.onSurface }}
            >
              Personal Information
            </Text>

            <TextInput
              label='Full Name'
              value={displayName}
              onChangeText={setDisplayName}
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Email'
              value={email}
              onChangeText={setEmail}
              mode='outlined'
              keyboardType='email-address'
              autoCapitalize='none'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Phone Number'
              value={phone}
              onChangeText={setPhone}
              mode='outlined'
              keyboardType='phone-pad'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Location'
              value={location}
              onChangeText={setLocation}
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Bio'
              value={bio}
              onChangeText={setBio}
              mode='outlined'
              multiline
              numberOfLines={3}
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />
          </Card.Content>
        </Card>

        {/* Professional Information */}
        <Card
          className='mx-4 mb-6'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='p-4'>
            <Text
              variant='titleMedium'
              className='font-semibold mb-4'
              style={{ color: theme.colors.onSurface }}
            >
              Professional Information
            </Text>

            <TextInput
              label='Current Job Title'
              value='Software Engineer'
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Years of Experience'
              value='5+ years'
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Skills'
              value='React, React Native, JavaScript, TypeScript'
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Education'
              value='Bachelor of Computer Science'
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />
          </Card.Content>
        </Card>

        {/* Social Links */}
        <Card
          className='mx-4 mb-8'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='p-4'>
            <Text
              variant='titleMedium'
              className='font-semibold mb-4'
              style={{ color: theme.colors.onSurface }}
            >
              Social Links
            </Text>

            <TextInput
              label='LinkedIn Profile'
              value='linkedin.com/in/demouser'
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />

            <TextInput
              label='Portfolio Website'
              value='www.demouser.dev'
              mode='outlined'
              className='mb-4'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
            />
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  )
}
