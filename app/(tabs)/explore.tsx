import { router } from 'expo-router'
import React from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import {
  Avatar,
  Card,
  Chip,
  FAB,
  IconButton,
  Text,
  useTheme,
} from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ApplicationsScreen() {
  const theme = useTheme()

  // Mock applications data
  const applications = [
    {
      id: 1,
      title: 'Construction Worker',
      company: 'BuildCorp Ltd',
      location: 'Downtown',
      salary: '$25-30/hour',
      appliedDate: '2 hours ago',
      status: 'Applied',
      statusColor: 'blue',
      companyLogo: '🏗️',
    },
    {
      id: 2,
      title: 'Warehouse Associate',
      company: 'LogiCorp',
      location: 'Industrial District',
      salary: '$22-26/hour',
      appliedDate: '1 day ago',
      status: 'Shortlisted',
      statusColor: 'green',
      companyLogo: '📦',
    },
    {
      id: 3,
      title: 'Security Guard',
      company: 'SecurePlus',
      location: 'Shopping Mall',
      salary: '$20-24/hour',
      appliedDate: '3 days ago',
      status: 'Hired',
      statusColor: 'purple',
      companyLogo: '🛡️',
    },
    {
      id: 4,
      title: 'Delivery Driver',
      company: 'QuickDeliver',
      location: 'Various Locations',
      salary: '$18-22/hour',
      appliedDate: '1 week ago',
      status: 'Applied',
      statusColor: 'blue',
      companyLogo: '🚚',
    },
    {
      id: 5,
      title: 'Cleaning Staff',
      company: 'CleanPro',
      location: 'Office Buildings',
      salary: '$16-20/hour',
      appliedDate: '2 weeks ago',
      status: 'Shortlisted',
      statusColor: 'green',
      companyLogo: '🧽',
    },
  ]

  const getStatusChip = (status: string, statusColor: string) => {
    const getChipStyle = () => {
      switch (statusColor) {
        case 'blue':
          return { backgroundColor: '#E3F2FD', color: '#1976D2' }
        case 'green':
          return { backgroundColor: '#E8F5E8', color: '#2E7D32' }
        case 'purple':
          return { backgroundColor: '#F3E5F5', color: '#7B1FA2' }
        case 'orange':
          return { backgroundColor: '#FFF3E0', color: '#F57C00' }
        default:
          return {
            backgroundColor: theme.colors.surfaceVariant,
            color: theme.colors.onSurfaceVariant,
          }
      }
    }

    const chipStyle = getChipStyle()

    return (
      <Chip
        style={{ backgroundColor: chipStyle.backgroundColor }}
        textStyle={{ color: chipStyle.color }}
      >
        {status}
      </Chip>
    )
  }

  const handleJobPress = (jobId: number) => {
    router.push(`/screens/job-details?id=${jobId}`)
  }

  const handleNewSearch = () => {
    router.push('/(tabs)')
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View className='flex-row items-center justify-between p-4'>
        <Text
          variant='headlineSmall'
          className='font-bold'
          style={{ color: theme.colors.onSurface }}
        >
          My Applications
        </Text>
        <IconButton icon='refresh' onPress={() => {}} />
      </View>

      <ScrollView
        className='flex-1'
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary Stats */}
        <View className='flex-row justify-between mb-6'>
          <Card className='flex-1 mr-2'>
            <Card.Content className='p-4 items-center'>
              <Text
                variant='headlineMedium'
                className='font-bold'
                style={{ color: theme.colors.primary }}
              >
                {applications.length}
              </Text>
              <Text
                variant='bodyMedium'
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Total Applied
              </Text>
            </Card.Content>
          </Card>

          <Card className='flex-1 ml-2'>
            <Card.Content className='p-4 items-center'>
              <Text
                variant='headlineMedium'
                className='font-bold'
                style={{ color: '#2E7D32' }}
              >
                {
                  applications.filter(
                    (app) =>
                      app.status === 'Shortlisted' || app.status === 'Hired'
                  ).length
                }
              </Text>
              <Text
                variant='bodyMedium'
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Shortlisted/Hired
              </Text>
            </Card.Content>
          </Card>
        </View>

        {/* Applications List */}
        <View className='mb-6'>
          <Text
            variant='titleLarge'
            className='mb-4 font-bold'
            style={{ color: theme.colors.onSurface }}
          >
            Recent Applications
          </Text>

          {applications.map((application, index) => (
            <TouchableOpacity
              key={application.id}
              onPress={() => handleJobPress(application.id)}
            >
              <Card className='mb-3 shadow-sm'>
                <Card.Content className='p-4'>
                  <View className='flex-row items-start justify-between mb-3'>
                    <View className='flex-row items-start flex-1'>
                      <Avatar.Text
                        size={50}
                        label={application.companyLogo}
                        className='bg-blue-500 mr-3'
                      />
                      <View className='flex-1'>
                        <Text
                          variant='titleMedium'
                          className='font-bold mb-1'
                          style={{ color: theme.colors.onSurface }}
                        >
                          {application.title}
                        </Text>
                        <Text
                          variant='bodyMedium'
                          style={{ color: theme.colors.onSurfaceVariant }}
                        >
                          {application.company}
                        </Text>
                      </View>
                    </View>
                    {getStatusChip(application.status, application.statusColor)}
                  </View>

                  <View className='flex-row justify-between items-center mb-2'>
                    <View className='flex-row items-center'>
                      <Text className='text-green-600 font-semibold mr-4'>
                        💰 {application.salary}
                      </Text>
                      <Text className='text-gray-600'>
                        📍 {application.location}
                      </Text>
                    </View>
                  </View>

                  <View className='flex-row justify-between items-center'>
                    <Text
                      variant='bodySmall'
                      style={{ color: theme.colors.onSurfaceVariant }}
                    >
                      Applied {application.appliedDate}
                    </Text>
                    {application.status === 'Hired' && (
                      <View className='flex-row items-center'>
                        <Text
                          variant='bodySmall'
                          className='font-semibold mr-1'
                          style={{ color: '#7B1FA2' }}
                        >
                          🎉 Congratulations!
                        </Text>
                      </View>
                    )}
                  </View>

                  {application.status === 'Shortlisted' && (
                    <View className='mt-3 p-3 bg-green-50 rounded-lg'>
                      <Text
                        variant='bodyMedium'
                        className='font-semibold mb-1'
                        style={{ color: '#2E7D32' }}
                      >
                        ✅ You&apos;ve been shortlisted!
                      </Text>
                      <Text variant='bodySmall' style={{ color: '#2E7D32' }}>
                        The employer is interested in your profile. You may be
                        contacted soon for an interview.
                      </Text>
                    </View>
                  )}

                  {application.status === 'Hired' && (
                    <View className='mt-3 p-3 bg-purple-50 rounded-lg'>
                      <Text
                        variant='bodyMedium'
                        className='font-semibold mb-1'
                        style={{ color: '#7B1FA2' }}
                      >
                        🎊 You got the job!
                      </Text>
                      <Text variant='bodySmall' style={{ color: '#7B1FA2' }}>
                        Congratulations! The employer has selected you for this
                        position. Check your messages for next steps.
                      </Text>
                    </View>
                  )}
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom spacing for FAB */}
        <View className='h-20' />
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon='plus'
        className='absolute bottom-4 right-4'
        style={{ backgroundColor: theme.colors.primary }}
        onPress={handleNewSearch}
      />
    </SafeAreaView>
  )
}
