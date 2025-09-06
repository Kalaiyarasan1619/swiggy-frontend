import { SearchBar } from '@/components/common/SearchBar';
import { CategoryList } from '@/components/food/CategoryList';
import { RestaurantList } from '@/components/restaurant/RestaurantList';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const searchResultAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Initial fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: false,
    }).start();

    // Continuous glow effect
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

  useEffect(() => {
    // Animate search results
    if (searchQuery) {
      Animated.spring(searchResultAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(searchResultAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [searchQuery]);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(147, 51, 234, 0.3)', 'rgba(236, 72, 153, 0.5)'],
  });

  // 🔥 MAIN FIX: Create sections for different content
  const sections = searchQuery ? ['search-results'] : ['categories', 'restaurants'];

  const renderItem = ({ item }) => {
    if (item === 'categories') {
      return (
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Popular Categories Section */}
          <View className="mb-6 mt-4">
            <View className="flex-row items-center px-4 mb-4">
              <Animated.View 
                className="w-2 h-2 bg-pink-500 rounded-full mr-3"
                style={{ opacity: glowOpacity }}
              />
              
              <Text className="text-lg font-bold">
                <Text className="text-purple-300">Popular</Text>
                <Text className="text-pink-400"> Categories</Text>
              </Text>
              
              <Animated.View 
                className="flex-1 h-0.5 bg-gradient-to-r from-purple-500/30 to-transparent ml-3"
                style={{ opacity: glowOpacity }}
              />
            </View>
            
            <CategoryList />
          </View>
        </Animated.View>
      );
    }
    
    if (item === 'restaurants') {
      return (
        <Animated.View style={{ opacity: fadeAnim }}>
          <View className="px-4">
            <View className="flex-row items-center mb-4">
              <Animated.View 
                className="w-2 h-2 bg-purple-500 rounded-full mr-3"
                style={{ opacity: glowOpacity }}
              />
              
              <Text className="text-lg font-bold">
                <Text className="text-purple-300">All</Text>
                <Text className="text-pink-400"> Restaurants</Text>
              </Text>
              
              <Animated.View 
                className="flex-1 h-0.5 bg-gradient-to-r from-purple-500/30 to-transparent ml-3"
                style={{ opacity: glowOpacity }}
              />
            </View>
            
            <RestaurantList />
          </View>
        </Animated.View>
      );
    }
    
    if (item === 'search-results') {
      return (
        <Animated.View 
          className="px-4 mt-4"
          style={{
            opacity: searchResultAnim,
            transform: [{
              translateY: searchResultAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              })
            }],
          }}
        >
          {/* Search Results Header */}
          <View className="mb-4">
            <Text className="text-lg font-bold text-purple-300 mb-2">
              Search Results
            </Text>
            
            <View className="bg-gray-900/70 border border-purple-500/30 rounded-xl p-3">
              <Text className="text-purple-400/80 text-sm">
                Showing results for:
              </Text>
              <Text className="text-pink-400 font-semibold text-base mt-1">
                "{searchQuery}"
              </Text>
            </View>
          </View>
          
          <RestaurantList searchQuery={searchQuery} />
        </Animated.View>
      );
    }
    
    return null;
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      {/* Animated Background Glow */}
      <Animated.View 
        className="absolute inset-0 bg-purple-900"
        style={{ opacity: glowAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.05, 0.15],
        }) }}
      />
      
      {/* Search Header - Fixed */}
      <Animated.View 
        className="p-4 bg-gray-900/95 border-b"
        style={{ 
          borderBottomColor: borderColor,
          borderBottomWidth: 1,
          opacity: fadeAnim,
        }}
      >
        <View className="relative">
          <Animated.View 
            className="absolute -inset-2 bg-purple-600/20 rounded-2xl"
            style={{ opacity: glowOpacity }}
          />
          
          <SearchBar
            placeholder="Search for restaurants and food"
            value={searchQuery}
            onChangeText={setSearchQuery}
            editable={true}
            autoFocus={true}
          />
        </View>
      </Animated.View>
      
      {/* 🚀 FIXED: Replace ScrollView with FlatList */}
      <FlatList
        data={sections}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}
