import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
// IMPORT: Import the router from expo-router
import { router } from 'expo-router';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title = 'SwiggyClone',
  showBack = false,
  onBackPress,
  rightComponent,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Pulsing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05, // A more subtle pulse
          duration: 1500,
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={['#1a1a1a', '#0f0f0f']}
      className="px-4 py-3 border-b-2 border-purple-600/40"
    >
      <View className="flex-row items-center justify-between">
        {showBack && (
          <TouchableOpacity 
            onPress={onBackPress} 
            className="mr-3 p-2 rounded-full bg-purple-900/30 border border-purple-500/30"
          >
            <Ionicons name="arrow-back" size={24} color="#c084fc" />
          </TouchableOpacity>
        )}
        
        <View className="flex-1">
          {/* Neon Title */}
          <Animated.Text 
            className="text-2xl font-bold text-purple-300"
            style={{ 
              transform: [{ scale: pulseAnim }],
              textShadowColor: 'rgba(192, 132, 252, 0.5)',
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: 10,
            }}
          >
            {title}
          </Animated.Text>
          
          {/* Glowing Location */}
          <View className="flex-row items-center mt-1">
            <View className="bg-purple-500/20 p-1 rounded-full">
              <Ionicons name="location-sharp" size={12} color="#e879f9" />
            </View>
            <Text className="text-sm text-purple-400 ml-2 font-medium">
              Deliver to Home
            </Text>
          </View>
        </View>

        {rightComponent || (
          // MODIFIED: Added onPress handler to navigate
          <TouchableOpacity 
            className="relative"
            onPress={() => router.push('/auth/profile')} // Navigate to the profile screen
          >
            {/* Outer Glow */}
            <Animated.View 
              className="absolute -inset-1 bg-purple-600/50 rounded-full"
              style={{
                opacity: pulseAnim.interpolate({
                  inputRange: [1, 1.05],
                  outputRange: [0.5, 1]
                })
              }}
            />
            {/* Inner Circle */}
            <View className="bg-gray-800/80 p-2 rounded-full border-2 border-purple-500/60">
              <Ionicons name="person-circle-outline" size={32} color="#e879f9" />
            </View>
          </TouchableOpacity>
        )}
      </View>
    </LinearGradient>
  );
};
