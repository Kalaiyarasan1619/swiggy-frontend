import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
  editable?: boolean;
  autoFocus?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search for restaurants and food',
  value,
  onChangeText,
  onPress,
  editable = true,
  autoFocus = false,
}) => {
  const glowAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Glowing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    ).start();

    // Pulse animation for icon
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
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

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push('/search');
    }
  };

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(147, 51, 234, 0.3)', 'rgba(236, 72, 153, 0.6)'],
  });

  if (!editable) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        className="relative overflow-hidden"
      >
        {/* Animated Glow Background */}
        <Animated.View 
          className="absolute inset-0 bg-purple-600/20 rounded-xl"
          style={{ opacity: glowOpacity }}
        />
        
        {/* Main Container */}
        <Animated.View 
          className="bg-gray-900/80 rounded-xl p-4 flex-row items-center border"
          style={{ borderColor }}
        >
          {/* Animated Search Icon */}
          <Animated.View 
            style={{ transform: [{ scale: pulseAnim }] }}
            className="mr-3"
          >
            <View className="bg-purple-500/20 p-1 rounded-full">
              <Ionicons name="search" size={20} color="#e879f9" />
            </View>
          </Animated.View>
          
          {/* Placeholder Text */}
          <Text className="flex-1 text-purple-300 font-medium">
            {placeholder}
          </Text>
          
          {/* Arrow Icon */}
          <Ionicons name="arrow-forward" size={20} color="#9333ea" />
        </Animated.View>
      </TouchableOpacity>
    );
  }

  return (
    <View className="relative">
      {/* Animated Glow Effect */}
      <Animated.View 
        className="absolute inset-0 bg-purple-600/10 rounded-xl blur-xl"
        style={{ opacity: glowOpacity }}
      />
      
      {/* Search Input Container */}
      <Animated.View 
        className="bg-gray-900/90 rounded-xl flex-row items-center border overflow-hidden"
        style={{ borderColor }}
      >
        {/* Search Icon with Glow */}
        <View className="ml-4">
          <Animated.View 
            style={{ transform: [{ scale: pulseAnim }] }}
            className="bg-purple-500/20 p-1.5 rounded-full"
          >
            <Ionicons name="search" size={20} color="#e879f9" />
          </Animated.View>
        </View>
        
        {/* Text Input */}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          className="flex-1 p-4 text-base text-purple-100 font-medium"
          autoFocus={autoFocus}
          placeholderTextColor="#9333ea"
          selectionColor="#e879f9"
          style={{ 
            textShadowColor: '#e879f9',
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 2 
          }}
        />
        
        {/* Clear Button (if value exists) */}
        {value && value.length > 0 && (
          <TouchableOpacity 
            onPress={() => onChangeText && onChangeText('')}
            className="mr-4 p-2 bg-purple-900/30 rounded-full"
          >
            <Ionicons name="close" size={16} color="#e879f9" />
          </TouchableOpacity>
        )}
      </Animated.View>
    </View>
  );
};
