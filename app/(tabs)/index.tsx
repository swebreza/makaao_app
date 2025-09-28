import { COLORS } from '@/constants/makkaoTheme'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import { Button, Card, Text, TextInput, useTheme } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
  const theme = useTheme()
  const [searchQuery, setSearchQuery] = useState('')

  // Profession categories data
  const professionCards = [
    { id: 1, title: 'Construction', icon: '🛠️', jobs: 1247 },
    { id: 2, title: 'Cleaning', icon: '🧽', jobs: 892 },
    { id: 3, title: 'Delivery', icon: '📦', jobs: 654 },
    { id: 4, title: 'Security', icon: '🛡️', jobs: 423 },
    { id: 5, title: 'Warehouse', icon: '📦', jobs: 756 },
    { id: 6, title: 'Retail', icon: '🛒', jobs: 934 },
  ]

  const handleVoiceSearch = () => {
    // Navigate to listening screen
    router.push('../screens/listening/index')
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Navigate to results screen
      router.push('../screens/results/index')
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        className='flex-1'
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className='mb-8'>
          <Text
            variant='headlineMedium'
            className='text-center mb-2 font-bold'
            style={{ color: COLORS.text }}
          >
            Find Your Perfect Job
          </Text>
          <Text
            variant='bodyLarge'
            className='text-center'
            style={{ color: COLORS.textSecondary }}
          >
            Search by skills or use voice search
          </Text>
        </View>

        {/* Worker Illustration */}
        <View className='items-center mb-8'>
          <View className='bg-gray-100 rounded-full p-8 mb-4 shadow-sm'>
            <Text className='text-6xl'>👷‍♂️</Text>
          </View>
          <Text
            variant='titleMedium'
            className='text-center'
            style={{ color: COLORS.text }}
          >
            Thousands of jobs waiting for you
          </Text>
        </View>

        {/* Search Bar */}
        <Card
          className='mb-6 shadow-sm'
          style={{ backgroundColor: theme.colors.surface }}
        >
          <Card.Content className='p-4'>
            <TextInput
              placeholder='Search by skills, location, or job title...'
              value={searchQuery}
              onChangeText={setSearchQuery}
              mode='outlined'
              className='flex-1'
              outlineColor={COLORS.gray300}
              activeOutlineColor={COLORS.primary}
              right={<TextInput.Icon icon='magnify' onPress={handleSearch} />}
            />
          </Card.Content>
        </Card>

        {/* Quick Profession Cards Grid */}
        <View className='mb-8'>
          <Text
            variant='titleLarge'
            className='mb-4 font-bold'
            style={{ color: COLORS.text }}
          >
            Quick Categories
          </Text>
          <View className='flex-row flex-wrap gap-3'>
            {professionCards.map((profession) => (
              <TouchableOpacity
                key={profession.id}
                onPress={() => {
                  setSearchQuery(profession.title)
                  handleSearch()
                }}
              >
                <Card
                  className='w-[48%] shadow-sm'
                  style={{ backgroundColor: theme.colors.surface }}
                >
                  <Card.Content className='p-4 items-center'>
                    <Text className='text-3xl mb-2'>{profession.icon}</Text>
                    <Text
                      variant='titleMedium'
                      className='text-center font-semibold mb-1'
                      style={{ color: COLORS.text }}
                    >
                      {profession.title}
                    </Text>
                    <Text
                      variant='bodySmall'
                      style={{ color: COLORS.textSecondary }}
                    >
                      {profession.jobs} jobs
                    </Text>
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Voice Search Section */}
        <View className='items-center mb-8'>
          <TouchableOpacity
            onPress={handleVoiceSearch}
            className='items-center'
          >
            {/* Pulsating Voice Button */}
            <View className='relative items-center justify-center'>
              <View className='absolute w-32 h-32 bg-gray-200 rounded-full opacity-30' />
              <View className='absolute w-24 h-24 bg-gray-300 rounded-full opacity-50' />
              <Card
                className='w-20 h-20 rounded-full items-center justify-center shadow-lg'
                style={{ backgroundColor: COLORS.primary }}
              >
                <Text
                  className='text-3xl'
                  style={{ color: COLORS.textInverse }}
                >
                  🎤
                </Text>
              </Card>
            </View>

            <Text
              variant='titleMedium'
              className='mt-4 font-bold text-center'
              style={{ color: COLORS.text }}
            >
              Voice Search
            </Text>
            <Text
              variant='bodyMedium'
              className='text-center mt-1'
              style={{ color: COLORS.textSecondary }}
            >
              Tap to search by voice
            </Text>
          </TouchableOpacity>
        </View>

        {/* CTA Buttons */}
        <View className='gap-3'>
          <Button
            mode='contained'
            onPress={handleSearch}
            className='py-2'
            buttonColor={COLORS.primary}
            textColor={COLORS.textInverse}
          >
            Search by Skills
          </Button>

          <Button
            mode='outlined'
            onPress={handleVoiceSearch}
            className='py-2'
            icon='microphone'
            textColor={COLORS.primary}
            // outlineColor={COLORS.primary}
          >
            Search by Voice
          </Button>
        </View>

        {/* Bottom spacing */}
        <View className='h-20' />
      </ScrollView>
    </SafeAreaView>
  )
}
