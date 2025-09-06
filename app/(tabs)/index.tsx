import { Header } from '@/components/common/Header';
import { CategoryList } from '@/components/food/CategoryList';
import { RestaurantList } from '@/components/restaurant/RestaurantList';
import React, { useEffect, useRef } from 'react';
import { Animated, FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Glowing animation without useNativeDriver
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

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  // 🔥 MAIN FIX: Create header component for FlatList
  const renderHeader = () => (
    <View>
      {/* Search Bar with Glow */}
      {/* <View className="p-4">
        <View className="shadow-2xl shadow-purple-500/50">
          <SearchBar 
            placeholder="Search for restaurants and food"
            editable={false}
            onPress={() => {}}
          />
        </View>
      </View> */}
      
      {/* Categories with Neon Border */}
      <View className="mb-6 border-t border-b border-purple-500/30 py-2">
        <CategoryList />
      </View>
      
      {/* Restaurants Header */}
      <View className="px-4 border-l-4 border-purple-500 pl-4 mb-4">
        {/* This is where RestaurantList header will be */}
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-black">
      {/* Animated Glow Background */}
      <Animated.View 
        className="absolute inset-0 bg-purple-900"
        style={{ opacity: glowOpacity }}
      />
      
      {/* Gradient Overlay */}
      <View className="absolute inset-0 bg-gradient-to-b from-purple-900/50 via-black to-black" />
      
      {/* Content */}
      <View className="flex-1">
        <Header />
        
        {/* 🚀 FIXED: Replace ScrollView with FlatList */}
        <FlatList
          data={[1]} // Dummy data for single item
          keyExtractor={() => 'main-content'}
          renderItem={() => (
            <View className="px-4 pb-6">
              <RestaurantList />
            </View>
          )}
          ListHeaderComponent={renderHeader}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        />
      </View>
    </SafeAreaView>
  );
}
