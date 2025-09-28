import { router } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Animated, Easing, View } from 'react-native'
import { Button, IconButton, Text } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ListeningScreen() {
  const [status, setStatus] = useState('Listening...')
  const [waveformAnim] = useState(new Animated.Value(0))

  useEffect(() => {
    // Start waveform animation
    const animateWaveform = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(waveformAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(waveformAnim, {
            toValue: 0,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start()
    }

    animateWaveform()

    // Simulate processing after 3 seconds
    const timer = setTimeout(() => {
      setStatus('Processing...')
      setTimeout(() => {
        // Navigate to results after processing
        router.push('../screens/results/index')
      }, 2000)
    }, 3000)

    return () => clearTimeout(timer)
  }, [waveformAnim])

  const handleCancel = () => {
    router.back()
  }

  // Create animated waveform bars
  const WaveformBar = ({ delay = 0, height = 20 }) => {
    const animatedHeight = waveformAnim.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [height, height * 0.3, height],
    })

    return (
      <Animated.View
        style={{
          width: 4,
          height: animatedHeight,
          backgroundColor: '#ffffff',
          borderRadius: 2,
          marginHorizontal: 2,
        }}
      />
    )
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
      }}
      className='items-center justify-center'
    >
      {/* Cancel Button */}
      <View className='absolute top-12 right-4 z-10'>
        <IconButton
          icon='close'
          iconColor='white'
          size={32}
          onPress={handleCancel}
          className='bg-black/30'
        />
      </View>

      {/* Waveform Animation */}
      <View className='items-center mb-8'>
        <View className='flex-row items-end justify-center mb-6'>
          <WaveformBar height={40} />
          <WaveformBar height={60} delay={100} />
          <WaveformBar height={30} delay={200} />
          <WaveformBar height={80} delay={300} />
          <WaveformBar height={50} delay={400} />
          <WaveformBar height={70} delay={500} />
          <WaveformBar height={35} delay={600} />
          <WaveformBar height={65} delay={700} />
          <WaveformBar height={45} delay={800} />
          <WaveformBar height={55} delay={900} />
        </View>

        {/* Microphone Icon */}
        <View className='w-20 h-20 bg-white/20 rounded-full items-center justify-center mb-4'>
          <Text className='text-3xl'>🎤</Text>
        </View>

        {/* Status Text */}
        <Text
          variant='headlineSmall'
          className='text-white font-bold text-center'
        >
          {status}
        </Text>

        {status === 'Listening...' && (
          <Text variant='bodyLarge' className='text-white/70 text-center mt-2'>
            Speak clearly about the job you&rsquo;re looking for
          </Text>
        )}

        {status === 'Processing...' && (
          <Text variant='bodyLarge' className='text-white/70 text-center mt-2'>
            Analyzing your request...
          </Text>
        )}
      </View>

      {/* Instructions */}
      <View className='absolute bottom-20 px-8'>
        <Text variant='bodyMedium' className='text-white/60 text-center'>
          Try saying: &ldquo;I&rsquo;m looking for construction jobs in
          downtown&quot; or &ldquo;Warehouse work with night shifts&quot;
        </Text>
      </View>

      {/* Cancel Button at Bottom */}
      <View className='absolute bottom-8'>
        <Button
          mode='outlined'
          onPress={handleCancel}
          className='border-white'
          textColor='white'
          icon='stop'
        >
          Cancel
        </Button>
      </View>
    </SafeAreaView>
  )
}
