import { router } from 'expo-router'
import React from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import {
  Avatar,
  Button,
  Card,
  Chip,
  IconButton,
  Text,
  useTheme,
} from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ResultsScreen() {
  const theme = useTheme()

  // Mock data for job results
  const bestMatch = {
    id: 1,
    title: 'Construction Worker',
    company: 'BuildCorp Ltd',
    location: 'Downtown',
    salary: '$25-30/hour',
    shift: 'Day Shift',
    posted: '2 hours ago',
    description:
      'Experienced construction worker needed for downtown building project. Must have safety certification.',
    requirements: [
      'Safety Certification',
      '2+ Years Experience',
      'Physical Fitness',
    ],
    match: 95,
  }

  const otherJobs = [
    {
      id: 2,
      title: 'Warehouse Associate',
      company: 'LogiCorp',
      location: 'Industrial District',
      salary: '$22-26/hour',
      shift: 'Night Shift',
      posted: '4 hours ago',
      match: 88,
    },
    {
      id: 3,
      title: 'Security Guard',
      company: 'SecurePlus',
      location: 'Shopping Mall',
      salary: '$20-24/hour',
      shift: 'Evening Shift',
      posted: '6 hours ago',
      match: 82,
    },
    {
      id: 4,
      title: 'Delivery Driver',
      company: 'QuickDeliver',
      location: 'Various Locations',
      salary: '$18-22/hour',
      shift: 'Flexible',
      posted: '1 day ago',
      match: 79,
    },
    {
      id: 5,
      title: 'Cleaning Staff',
      company: 'CleanPro',
      location: 'Office Buildings',
      salary: '$16-20/hour',
      shift: 'Morning Shift',
      posted: '2 days ago',
      match: 75,
    },
  ]

  const handleJobPress = (jobId: number) => {
    router.push(`../screens/job-details/index?id=${jobId}`)
  }

  const handleFinish = () => {
    router.push('../(tabs)/')
  }

  const handleChangeRequest = () => {
    router.push('../(tabs)/')
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View className='flex-row items-center justify-between p-4'>
        <IconButton icon='arrow-left' onPress={() => router.back()} />
        <Text
          variant='headlineSmall'
          className='font-bold'
          style={{ color: theme.colors.onSurface }}
        >
          Top Results For Your Request
        </Text>
        <View className='w-12' />
      </View>

      <ScrollView
        className='flex-1'
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Best Match Card */}
        <View className='mb-6'>
          <Text
            variant='titleLarge'
            className='mb-3 font-bold'
            style={{ color: theme.colors.primary }}
          >
            🏆 Best Match
          </Text>

          <TouchableOpacity onPress={() => handleJobPress(bestMatch.id)}>
            <Card
              className='shadow-lg border-2'
              style={{
                borderColor: theme.colors.primary,
                backgroundColor: theme.colors.primaryContainer,
              }}
            >
              <Card.Content className='p-4'>
                <View className='flex-row justify-between items-start mb-3'>
                  <View className='flex-1'>
                    <Text
                      variant='titleLarge'
                      className='font-bold mb-1'
                      style={{ color: theme.colors.onPrimaryContainer }}
                    >
                      {bestMatch.title}
                    </Text>
                    <Text
                      variant='titleMedium'
                      style={{ color: theme.colors.onPrimaryContainer }}
                    >
                      {bestMatch.company}
                    </Text>
                  </View>
                  <Chip className='bg-green-500' textStyle={{ color: 'white' }}>
                    {bestMatch.match}% Match
                  </Chip>
                </View>

                <View className='flex-row items-center mb-3'>
                  <Avatar.Icon
                    size={32}
                    icon='map-marker'
                    className='bg-blue-500 mr-2'
                  />
                  <Text
                    variant='bodyMedium'
                    style={{ color: theme.colors.onPrimaryContainer }}
                  >
                    {bestMatch.location}
                  </Text>
                </View>

                <View className='flex-row justify-between mb-3'>
                  <View className='flex-row items-center'>
                    <Text className='text-green-600 font-bold text-lg'>
                      💰 {bestMatch.salary}
                    </Text>
                  </View>
                  <View className='flex-row items-center'>
                    <Text className='text-blue-600 font-semibold'>
                      🕒 {bestMatch.shift}
                    </Text>
                  </View>
                </View>

                <Text
                  variant='bodyMedium'
                  className='mb-3'
                  style={{ color: theme.colors.onPrimaryContainer }}
                >
                  {bestMatch.description}
                </Text>

                <View className='flex-row flex-wrap gap-2'>
                  {bestMatch.requirements.map((req, index) => (
                    <Chip
                      key={index}
                      className='bg-white/20'
                      textStyle={{ color: theme.colors.onPrimaryContainer }}
                    >
                      {req}
                    </Chip>
                  ))}
                </View>

                <Text
                  variant='bodySmall'
                  className='mt-3'
                  style={{ color: theme.colors.onPrimaryContainer }}
                >
                  Posted {bestMatch.posted}
                </Text>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        </View>

        {/* Other Jobs */}
        <View className='mb-6'>
          <Text
            variant='titleLarge'
            className='mb-3 font-bold'
            style={{ color: theme.colors.onSurface }}
          >
            Other Opportunities
          </Text>

          {otherJobs.map((job) => (
            <TouchableOpacity
              key={job.id}
              onPress={() => handleJobPress(job.id)}
            >
              <Card className='mb-3 shadow-sm'>
                <Card.Content className='p-4'>
                  <View className='flex-row justify-between items-start mb-2'>
                    <View className='flex-1'>
                      <Text
                        variant='titleMedium'
                        className='font-bold'
                        style={{ color: theme.colors.onSurface }}
                      >
                        {job.title}
                      </Text>
                      <Text
                        variant='bodyMedium'
                        style={{ color: theme.colors.onSurfaceVariant }}
                      >
                        {job.company}
                      </Text>
                    </View>
                    <Chip
                      className='bg-blue-100'
                      textStyle={{ color: theme.colors.primary }}
                    >
                      {job.match}% Match
                    </Chip>
                  </View>

                  <View className='flex-row justify-between items-center'>
                    <View className='flex-row items-center'>
                      <Text className='text-green-600 font-semibold mr-4'>
                        💰 {job.salary}
                      </Text>
                      <Text className='text-gray-600'>📍 {job.location}</Text>
                    </View>
                  </View>

                  <View className='flex-row justify-between items-center mt-2'>
                    <Text className='text-blue-600'>🕒 {job.shift}</Text>
                    <Text
                      variant='bodySmall'
                      style={{ color: theme.colors.onSurfaceVariant }}
                    >
                      {job.posted}
                    </Text>
                  </View>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom spacing for buttons */}
        <View className='h-20' />
      </ScrollView>

      {/* Footer Buttons */}
      <View
        className='absolute bottom-0 left-0 right-0 p-4'
        style={{ backgroundColor: theme.colors.background }}
      >
        <View className='flex-row gap-3'>
          <Button mode='outlined' onPress={handleFinish} className='flex-1'>
            Finish
          </Button>
          <Button
            mode='contained'
            onPress={handleChangeRequest}
            className='flex-1'
            style={{ backgroundColor: theme.colors.primary }}
          >
            Change Request
          </Button>
        </View>
      </View>
    </SafeAreaView>
  )
}
