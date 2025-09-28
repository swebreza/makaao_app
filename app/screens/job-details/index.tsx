import { router, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { ScrollView, View } from 'react-native'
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

export default function JobDetailsScreen() {
  const theme = useTheme()
  const { id } = useLocalSearchParams()

  // Mock job data - in real app, this would be fetched based on id
  const jobData = {
    id: id || '1',
    title: 'Construction Worker',
    company: 'BuildCorp Ltd',
    companyLogo: '🏗️', // In real app, this would be an image URL
    salary: '$25-30/hour',
    location: 'Downtown Construction Site',
    shift: 'Day Shift (8 AM - 5 PM)',
    posted: '2 hours ago',
    description: `We are looking for an experienced construction worker to join our team for a major downtown building project. The ideal candidate will have hands-on experience in construction work and a strong commitment to safety.

Responsibilities:
• Perform various construction tasks including framing, concrete work, and finishing
• Follow safety protocols and maintain a clean work environment
• Work collaboratively with team members and supervisors
• Operate construction tools and equipment safely
• Complete tasks according to project specifications and timelines

This is a full-time position with opportunities for overtime and career advancement. We offer competitive pay, benefits, and a supportive work environment.`,
    requirements: [
      'Safety Certification (OSHA 10 minimum)',
      '2+ years construction experience',
      'Physical fitness and ability to lift 50+ lbs',
      "Valid driver's license preferred",
      'Ability to work in outdoor conditions',
      'Strong teamwork and communication skills',
    ],
    benefits: [
      'Health Insurance',
      'Dental & Vision',
      '401(k) with matching',
      'Paid Time Off',
      'Overtime Pay',
      'Safety Bonuses',
    ],
    contactPerson: 'Mike Johnson',
    contactPhone: '(555) 123-4567',
    match: 95,
  }

  const handleApply = () => {
    router.push('../screens/apply-confirmation/index')
  }

  const handleBack = () => {
    router.back()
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
          Job Details
        </Text>
      </View>

      <ScrollView
        className='flex-1'
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Card */}
        <Card className='mb-6 shadow-lg'>
          <Card.Content className='p-6'>
            <View className='flex-row items-start mb-4'>
              <Avatar.Text
                size={60}
                label={jobData.companyLogo}
                className='bg-blue-500 mr-4'
              />
              <View className='flex-1'>
                <Text
                  variant='headlineSmall'
                  className='font-bold mb-1'
                  style={{ color: theme.colors.onSurface }}
                >
                  {jobData.title}
                </Text>
                <Text
                  variant='titleMedium'
                  className='mb-2'
                  style={{ color: theme.colors.primary }}
                >
                  {jobData.company}
                </Text>
                <Chip
                  className='bg-green-100'
                  textStyle={{ color: theme.colors.primary }}
                >
                  {jobData.match}% Match
                </Chip>
              </View>
            </View>

            <View className='bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg mb-4'>
              <Text
                variant='headlineSmall'
                className='font-bold text-center'
                style={{ color: theme.colors.primary }}
              >
                {jobData.salary}
              </Text>
              <Text
                variant='bodyMedium'
                className='text-center'
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Competitive hourly rate
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Meta Information */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <Text
              variant='titleLarge'
              className='mb-4 font-bold'
              style={{ color: theme.colors.onSurface }}
            >
              Job Information
            </Text>

            <View className='space-y-3'>
              <View className='flex-row items-center'>
                <Avatar.Icon
                  size={32}
                  icon='map-marker'
                  className='bg-blue-500 mr-3'
                />
                <View>
                  <Text
                    variant='bodyMedium'
                    style={{ color: theme.colors.onSurfaceVariant }}
                  >
                    Location
                  </Text>
                  <Text
                    variant='titleMedium'
                    style={{ color: theme.colors.onSurface }}
                  >
                    {jobData.location}
                  </Text>
                </View>
              </View>

              <View className='flex-row items-center'>
                <Avatar.Icon
                  size={32}
                  icon='clock-outline'
                  className='bg-green-500 mr-3'
                />
                <View>
                  <Text
                    variant='bodyMedium'
                    style={{ color: theme.colors.onSurfaceVariant }}
                  >
                    Shift
                  </Text>
                  <Text
                    variant='titleMedium'
                    style={{ color: theme.colors.onSurface }}
                  >
                    {jobData.shift}
                  </Text>
                </View>
              </View>

              <View className='flex-row items-center'>
                <Avatar.Icon
                  size={32}
                  icon='calendar-clock'
                  className='bg-orange-500 mr-3'
                />
                <View>
                  <Text
                    variant='bodyMedium'
                    style={{ color: theme.colors.onSurfaceVariant }}
                  >
                    Posted
                  </Text>
                  <Text
                    variant='titleMedium'
                    style={{ color: theme.colors.onSurface }}
                  >
                    {jobData.posted}
                  </Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Job Description */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <Text
              variant='titleLarge'
              className='mb-4 font-bold'
              style={{ color: theme.colors.onSurface }}
            >
              Job Description
            </Text>
            <Text
              variant='bodyMedium'
              style={{ color: theme.colors.onSurface, lineHeight: 22 }}
            >
              {jobData.description}
            </Text>
          </Card.Content>
        </Card>

        {/* Requirements */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <Text
              variant='titleLarge'
              className='mb-4 font-bold'
              style={{ color: theme.colors.onSurface }}
            >
              Requirements
            </Text>
            <View className='flex-row flex-wrap gap-2'>
              {jobData.requirements.map((req, index) => (
                <Chip
                  key={index}
                  className='mb-2'
                  style={{ backgroundColor: theme.colors.surfaceVariant }}
                >
                  {req}
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Benefits */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <Text
              variant='titleLarge'
              className='mb-4 font-bold'
              style={{ color: theme.colors.onSurface }}
            >
              Benefits
            </Text>
            <View className='flex-row flex-wrap gap-2'>
              {jobData.benefits.map((benefit, index) => (
                <Chip
                  key={index}
                  className='mb-2'
                  style={{ backgroundColor: theme.colors.primaryContainer }}
                  textStyle={{ color: theme.colors.onPrimaryContainer }}
                >
                  {benefit}
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Contact Information */}
        <Card className='mb-6'>
          <Card.Content className='p-4'>
            <Text
              variant='titleLarge'
              className='mb-4 font-bold'
              style={{ color: theme.colors.onSurface }}
            >
              Contact Information
            </Text>

            <View className='flex-row items-center mb-3'>
              <Avatar.Icon
                size={32}
                icon='account'
                className='bg-purple-500 mr-3'
              />
              <View>
                <Text
                  variant='bodyMedium'
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  Contact Person
                </Text>
                <Text
                  variant='titleMedium'
                  style={{ color: theme.colors.onSurface }}
                >
                  {jobData.contactPerson}
                </Text>
              </View>
            </View>

            <View className='flex-row items-center'>
              <Avatar.Icon
                size={32}
                icon='phone'
                className='bg-green-500 mr-3'
              />
              <View>
                <Text
                  variant='bodyMedium'
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  Phone
                </Text>
                <Text
                  variant='titleMedium'
                  style={{ color: theme.colors.onSurface }}
                >
                  {jobData.contactPhone}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Bottom spacing for button */}
        <View className='h-20' />
      </ScrollView>

      {/* Apply Button */}
      <View
        className='absolute bottom-0 left-0 right-0 p-4'
        style={{ backgroundColor: theme.colors.background }}
      >
        <Button
          mode='contained'
          onPress={handleApply}
          className='py-3'
          style={{ backgroundColor: theme.colors.primary }}
          contentStyle={{ height: 50 }}
        >
          Apply Now
        </Button>
      </View>
    </SafeAreaView>
  )
}
