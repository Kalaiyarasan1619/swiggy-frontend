import { CartButton } from '@/components/cart/CartButton';
import { MenuSection } from '@/components/food/MenuSection';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Hooks
import { useRestaurantById, useRestaurantMenu } from '@/hooks/useRestaurants';

export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  // API Hooks
  const { restaurant, loading: restaurantLoading, error: restaurantError, refetch: refetchRestaurant } = useRestaurantById(id as string);
  const { menu, loading: menuLoading, error: menuError, refetch: refetchMenu } = useRestaurantMenu(id as string);

  const loading = restaurantLoading || menuLoading;
  const error = restaurantError || menuError;

  // ⚡ Anim Setup
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: false }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: false }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 700, useNativeDriver: false }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 2000, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 2000, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.9] });
  const neonBorder = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(147, 51, 234, 0.3)', 'rgba(236, 72, 153, 0.9)'],
  });

  const handleRetry = () => {
    refetchRestaurant();
    refetchMenu();
  };

  // ⚡ Loading Screen
  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-black justify-center items-center">
        <Animated.View className="p-8 rounded-3xl border"
          style={{ borderColor: neonBorder, borderWidth: 2, opacity: fadeAnim }}
        >
          <ActivityIndicator size="large" color="#a855f7" />
          <Text className="mt-4 text-purple-300 font-bold">Loading restaurant...</Text>
        </Animated.View>
      </SafeAreaView>
    );
  }

  // ⚡ Error Screen
  if (error || !restaurant) {
    return (
      <SafeAreaView className="flex-1 bg-black justify-center items-center p-6">
        <Animated.View className="p-8 rounded-2xl border border-red-500/40 items-center"
          style={{ opacity: fadeAnim }}
        >
          <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
          <Text className="text-red-400 mt-4 font-bold text-xl">Failed to load</Text>
          <Text className="text-red-400/70 mt-2">{error}</Text>
          <TouchableOpacity onPress={handleRetry} className="mt-6 bg-red-600/20 px-6 py-3 rounded-xl border border-red-500/40">
            <Text className="text-red-300 font-bold">Retry</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    );
  }

  // ⚡ Main Screen
  return (
    <SafeAreaView className="flex-1 bg-black">
      {/* Background Glow */}
      <Animated.View className="absolute inset-0 bg-purple-900"
        style={{ opacity: glowOpacity.interpolate({ inputRange: [0.3, 0.9], outputRange: [0.08, 0.2] }) }}
      />

      {/* Header */}
      <Animated.View className="flex-row items-center p-4 bg-gray-900/95 border-b"
        style={{ borderBottomColor: neonBorder, borderBottomWidth: 1 }}
      >
        <TouchableOpacity onPress={() => router.back()} className="p-2 bg-purple-500/20 rounded-full border border-purple-500/30">
          <Ionicons name="arrow-back" size={24} color="#a855f7" />
        </TouchableOpacity>
        <Text className="flex-1 text-xl font-bold ml-4 text-purple-300">{restaurant.name}</Text>
        <TouchableOpacity onPress={handleRetry} className="p-2 bg-pink-500/20 rounded-full border border-pink-500/30">
          <Ionicons name="refresh-outline" size={24} color="#ec4899" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Image source={{ uri: restaurant.image }} className="w-full h-60" resizeMode="cover" />
          <Animated.View className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" style={{ opacity: glowOpacity }} />
        </Animated.View>

        {/* Info Card */}
        <Animated.View className="bg-gray-900/95 mx-4 mt-4 p-6 rounded-2xl border shadow-2xl"
          style={{ borderColor: neonBorder, borderWidth: 1, transform: [{ translateY: slideAnim }], opacity: fadeAnim }}
        >
          <Text className="text-3xl font-bold text-purple-300">{restaurant.name}</Text>
          <Text className="mt-2 text-gray-300">{restaurant.description}</Text>

          <View className="flex-row mt-4 flex-wrap gap-3">
            <View className="bg-green-500/20 px-3 py-1 rounded-full border border-green-400/30 flex-row items-center">
              <Ionicons name="star" color="#10b981" size={16} /><Text className="ml-1 text-green-400">{restaurant.rating}</Text>
            </View>
            <View className="bg-blue-500/20 px-3 py-1 rounded-full border border-blue-400/30 flex-row items-center">
              <Ionicons name="time-outline" color="#3b82f6" size={16} /><Text className="ml-1 text-blue-300">{restaurant.deliveryTime}</Text>
            </View>
            <View className="bg-yellow-500/20 px-3 py-1 rounded-full border border-yellow-400/30 flex-row items-center">
              <Ionicons name="wallet-outline" color="#eab308" size={16} /><Text className="ml-1 text-yellow-300">₹{restaurant.costForTwo}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Menu Section */}
        <View className="mt-6">
          {menuLoading ? (
            <View className="bg-gray-900/95 mx-4 p-6 rounded-2xl border border-purple-500/30 items-center">
              <ActivityIndicator size="large" color="#a855f7" />
              <Text className="text-purple-300 mt-3">Loading menu...</Text>
            </View>
          ) : menu.length > 0 ? (
            <MenuSection menuItems={menu} restaurantId={restaurant.id} restaurantName={restaurant.name} />
          ) : (
            <View className="bg-gray-900/95 mx-4 p-6 rounded-2xl border border-gray-700/30 items-center">
              <Ionicons name="restaurant-outline" size={48} color="#6b7280" />
              <Text className="text-gray-400 mt-2">No menu available</Text>
            </View>
          )}
        </View>

        <View className="h-24" />
      </ScrollView>

      {/* Fixed Neon Cart */}
      <Animated.View className="absolute bottom-0 left-0 right-0 bg-black/80 border-t" style={{ borderTopColor: neonBorder, borderTopWidth: 1, opacity: fadeAnim }}>
        <CartButton />
      </Animated.View>
    </SafeAreaView>
  );
}
