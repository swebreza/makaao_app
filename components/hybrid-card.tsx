import React from 'react'
import { View } from 'react-native'
import { Button, Card, Chip, Text, useTheme } from 'react-native-paper'

interface HybridCardProps {
  title: string
  description: string
  variant?: 'default' | 'gradient' | 'outlined'
  onPress?: () => void
}

export function HybridCard({
  title,
  description,
  variant = 'default',
  onPress,
}: HybridCardProps) {
  const theme = useTheme()

  const getCardClasses = () => {
    switch (variant) {
      case 'gradient':
        return 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-xl'
      case 'outlined':
        return 'border-2 border-gray-300'
      default:
        return 'shadow-md'
    }
  }

  const getTextColor = () => {
    return variant === 'gradient' ? 'white' : theme.colors.onSurface
  }

  return (
    <Card
      className={`p-4 mb-4 ${getCardClasses()}`}
      style={{
        backgroundColor:
          variant === 'gradient' ? undefined : theme.colors.surface,
      }}
    >
      <Card.Content className='p-4'>
        <Text
          variant='titleLarge'
          className='mb-2 font-bold'
          style={{ color: getTextColor() }}
        >
          {title}
        </Text>
        <Text
          variant='bodyMedium'
          className='mb-4'
          style={{ color: getTextColor() }}
        >
          {description}
        </Text>
        <View className='flex-row gap-2'>
          <Chip
            icon='star'
            className={`${
              variant === 'gradient' ? 'bg-white/20' : 'bg-yellow-100'
            }`}
          >
            Featured
          </Chip>
          <Chip
            icon='heart'
            className={`${
              variant === 'gradient' ? 'bg-white/20' : 'bg-red-100'
            }`}
          >
            Popular
          </Chip>
        </View>
        {onPress && (
          <Button
            mode={variant === 'gradient' ? 'outlined' : 'contained'}
            onPress={onPress}
            className={`mt-4 ${
              variant === 'gradient' ? 'border-white' : 'bg-blue-500'
            }`}
          >
            Learn More
          </Button>
        )}
      </Card.Content>
    </Card>
  )
}

export default HybridCard
