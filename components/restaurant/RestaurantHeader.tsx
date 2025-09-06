import { colors } from '@/styles/colors';
import { Restaurant } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, View } from 'react-native';

interface RestaurantHeaderProps {
  restaurant: Restaurant;
}

export const RestaurantHeader: React.FC<RestaurantHeaderProps> = ({ restaurant }) => {
  return (
    <View>
      <Image
        source={{ uri: restaurant.image }}
        className="w-full h-48"
        resizeMode="cover"
      />
      
      <View className="bg-white p-4">
        <Text className="text-2xl font-bold mb-2">{restaurant.name}</Text>
        <Text className="text-secondary mb-2">{restaurant.cuisine.join(', ')}</Text>
        
        <View className="flex-row items-center mb-2">
          <Ionicons name="star" size={16} color={colors.success} />
          <Text className="ml-1 font-semibold">{restaurant.rating}</Text>
          <Text className="ml-4 text-secondary">
            {restaurant.deliveryTime} • ₹{restaurant.costForTwo} for two
          </Text>
        </View>

        <View className="flex-row items-center">
          <Ionicons name="location-outline" size={16} color={colors.secondary} />
          <Text className="ml-1 text-secondary">{restaurant.distance}</Text>
        </View>
      </View>
    </View>
  );
};
