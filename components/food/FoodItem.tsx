import { useCart } from '@/hooks/useCart';
import { colors } from '@/styles/colors';
import { MenuItem } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, Text, TouchableOpacity, View } from 'react-native';

interface FoodItemProps {
  item: MenuItem;
  restaurantId?: string;
  restaurantName?: string;
}

export const FoodItem: React.FC<FoodItemProps> = ({
  item,
  restaurantId = '',
  restaurantName = ''
}) => {
  const { addItem } = useCart();

  const glowAnim = useRef(new Animated.Value(0)).current;

  // Neon Glow Pulsing Animation
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false, // 🚫 disabled as requested
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [glowAnim]);

  const animatedShadowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 0.8],
  });

  const handleAddToCart = () => {
    const cartItem = {
      ...item,
      quantity: 1,
      restaurantId,
      restaurantName,
      category: item.category,
      preparationTime: '20-25 mins',
    };
    addItem(cartItem);
  };

  return (
    <Animated.View
      className="m-3 rounded-xl overflow-hidden bg-gray-900 border border-purple-500/30"
      style={{
        shadowColor: '#a855f7', // violet-500 glow
        shadowOpacity: animatedShadowOpacity,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 0 },
      }}
    >
      <View className="flex-row p-4">
        {/* Left Info Block */}
        <View className="flex-1 pr-4">
          {/* Veg/Non-veg + Bestseller */}
          <View className="flex-row items-center mb-2">
            <View
              className={`w-4 h-4 border-2 rounded mr-2 ${
                item.isVeg ? 'border-green-400' : 'border-red-500'
              }`}
            >
              <View
                className={`w-2 h-2 rounded-full m-0.5 ${
                  item.isVeg ? 'bg-green-400' : 'bg-red-500'
                }`}
              />
            </View>
            {item.bestseller && (
              <View className="bg-orange-500/20 px-2 py-1 rounded">
                <Text className="text-orange-400 text-xs font-bold">🔥 BESTSELLER</Text>
              </View>
            )}
          </View>

          {/* Name + Price */}
          <Text className="text-lg font-bold text-purple-200 mb-1">{item.name}</Text>
          <Text className="text-base font-semibold text-pink-400 mb-2">₹{item.price}</Text>

          {/* Rating */}
          {item.rating && (
            <View className="flex-row items-center mb-2">
              <Ionicons name="star" size={14} color={colors.success} />
              <Text className="ml-1 text-sm text-green-400">{item.rating}</Text>
            </View>
          )}

          {/* Description */}
          <Text className="text-xs text-gray-400">{item.description}</Text>
        </View>

        {/* Right Image + ADD Button */}
        <View className="w-32 relative">
          {item.image && (
            <Image
              source={{ uri: item.image }}
              className="w-full h-24 rounded-lg border border-purple-600/40"
              resizeMode="cover"
            />
          )}
          <TouchableOpacity
            onPress={handleAddToCart}
            className="absolute -bottom-3 self-center bg-black border border-pink-500 px-6 py-2 rounded-full"
          >
            <Text className="text-pink-400 font-bold">+ ADD</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};
