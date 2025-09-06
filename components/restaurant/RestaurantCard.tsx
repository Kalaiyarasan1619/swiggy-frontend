import { Restaurant } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, Text, TouchableOpacity, View } from 'react-native';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const [imageError, setImageError] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Glow animation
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
  }, []);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: false,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: false,
    }).start();
  };

  const handlePress = () => {
    router.push(`/restaurant/${restaurant.id}`);
  };

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(147, 51, 234, 0.2)', 'rgba(236, 72, 153, 0.4)'],
  });

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        borderColor,
      }}
      className="border rounded-xl overflow-hidden"
    >
      <TouchableOpacity
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        className="bg-gray-900/90 overflow-hidden"
      >
        {/* Image Section */}
        <View className="relative">
          {!imageError ? (
            <Image
              source={{ uri: restaurant.image }}
              className="w-full h-48"
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <View className="w-full h-48 bg-gray-800 justify-center items-center">
              <Text className="text-4xl">🍴</Text>
            </View>
          )}
          
          {/* Dark Gradient Overlay */}
          <View className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          {/* Promoted Badge */}
          {restaurant.promoted && (
            <Animated.View 
              className="absolute top-2 left-2 bg-purple-600/90 px-3 py-1.5 rounded-full border border-purple-400/50"
              style={{
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1],
                }),
              }}
            >
              <Text className="text-white text-xs font-bold tracking-wider">PROMOTED</Text>
            </Animated.View>
          )}
          
          {/* Discount Badge */}
          {restaurant.discount && (
            <View className="absolute bottom-2 left-2 bg-pink-600/90 px-3 py-1.5 rounded-full border border-pink-400/50">
              <Text className="text-white text-xs font-bold">{restaurant.discount}</Text>
            </View>
          )}
          
          {/* Rating Badge (Top Right) */}
          <View className="absolute top-2 right-2 bg-gray-900/80 px-2 py-1 rounded-full flex-row items-center border border-green-500/30">
            <Ionicons name="star" size={14} color="#10b981" />
            <Text className="ml-1 font-bold text-green-400">{restaurant.rating}</Text>
          </View>
        </View>

        {/* Content Section */}
        <View className="p-4">
          {/* Restaurant Name */}
          <Text className="text-xl font-bold mb-1 text-purple-100">
            {restaurant.name}
          </Text>
          
          {/* Cuisine */}
          <Text className="text-purple-400/80 text-sm mb-3">
            {restaurant.cuisine.join(' • ')}
          </Text>

          {/* Info Row */}
          <View className="flex-row items-center justify-between mb-2">
            {/* Delivery Time */}
            <View className="flex-row items-center">
              <View className="bg-purple-900/30 p-1 rounded-full">
                <Ionicons name="time-outline" size={14} color="#e879f9" />
              </View>
              <Text className="ml-2 text-purple-300 font-medium">
                {restaurant.deliveryTime}
              </Text>
            </View>
            
            {/* Cost */}
            <Text className="text-purple-400/70 font-medium">
              ₹{restaurant.costForTwo} for two
            </Text>
          </View>

          {/* Distance Row */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Animated.View 
                style={{
                  opacity: glowAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.5, 1],
                  }),
                }}
                className="bg-pink-900/30 p-1 rounded-full"
              >
                <Ionicons name="location" size={14} color="#f472b6" />
              </Animated.View>
              <Text className="ml-2 text-pink-400/80 text-sm">{restaurant.distance}</Text>
            </View>
            
            {/* Quick View Button */}
            <TouchableOpacity className="bg-purple-900/30 px-3 py-1 rounded-full border border-purple-500/30">
              <Text className="text-purple-300 text-xs font-medium">Quick View</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};
