import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useRestaurants } from '@/hooks/useRestaurants';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import { Animated, FlatList, RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import { RestaurantCard } from './RestaurantCard';

interface RestaurantListProps {
  searchQuery?: string;
}

export const RestaurantList: React.FC<RestaurantListProps> = ({ searchQuery }) => {
  const { restaurants, loading, error, refetch } = useRestaurants(searchQuery);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  
  // Dynamic card animations that update when restaurants change
  const [cardAnimations, setCardAnimations] = React.useState<Animated.Value[]>([]);

  // Update card animations when restaurants data changes
  useEffect(() => {
    const newAnimations = restaurants.map(() => new Animated.Value(0));
    setCardAnimations(newAnimations);
  }, [restaurants.length]);

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: false,
    }).start();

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
  }, [fadeAnim, glowAnim]);

  // Animate cards when data loads
  useEffect(() => {
    if (restaurants.length > 0 && cardAnimations.length > 0) {
      // Reset all animations
      cardAnimations.forEach(anim => anim.setValue(0));
      
      // Staggered card animations
      const animations = cardAnimations.map((anim, index) =>
        Animated.timing(anim, {
          toValue: 1,
          duration: 500,
          delay: index * 100,
          useNativeDriver: false,
        })
      );
      
      Animated.parallel(animations).start();
    }
  }, [restaurants, cardAnimations]);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  // Handle restaurant card press
  const handleRestaurantPress = (restaurant: any) => {
    console.log('Restaurant pressed:', restaurant.name);
    // TODO: Navigate to restaurant details
    // navigation.navigate('RestaurantDetails', { restaurantId: restaurant.id });
  };

  // Handle retry when there's an error
  const handleRetry = () => {
    console.log('Retrying API call...');
    refetch();
  };

  // Loading State
  if (loading) {
    return (
      <View className="flex-1 justify-center items-center py-12">
        <Animated.View 
          className="bg-purple-900/20 p-8 rounded-2xl border border-purple-500/30"
          style={{ opacity: glowOpacity }}
        >
          <LoadingSpinner size="large" />
          <Animated.Text 
            className="mt-4 text-purple-300 text-center font-medium"
            style={{ opacity: glowOpacity }}
          >
            {searchQuery ? `Searching for "${searchQuery}"...` : 'Loading restaurants...'}
          </Animated.Text>
          <Animated.Text 
            className="mt-2 text-purple-400/60 text-center text-sm"
            style={{ opacity: glowOpacity }}
          >
            Fetching fresh data from server
          </Animated.Text>
        </Animated.View>
      </View>
    );
  }

  // Error State
  if (error) {
    return (
      <Animated.View 
        className="flex-1 justify-center items-center py-12"
        style={{ opacity: fadeAnim }}
      >
        <View className="bg-red-900/20 p-8 rounded-2xl border border-red-500/30">
          <View className="bg-red-500/10 p-4 rounded-full mb-4 self-center">
            <Ionicons name="alert-circle-outline" size={48} color="#ef4444" />
          </View>
          
          <Text className="text-lg text-red-300 mb-2 text-center font-semibold">
            Failed to load restaurants
          </Text>
          
          <Text className="text-red-400/70 text-center mb-4 text-sm">
            {error}
          </Text>
          
          <TouchableOpacity
            onPress={handleRetry}
            className="bg-red-500/20 border border-red-500/30 px-6 py-3 rounded-lg"
          >
            <Text className="text-red-300 text-center font-medium">
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  }

  // Empty State
  if (restaurants.length === 0) {
    return (
      <Animated.View 
        className="flex-1 justify-center items-center py-12"
        style={{ opacity: fadeAnim }}
      >
        <View className="bg-gray-900/50 p-8 rounded-2xl border border-purple-500/20">
          <View className="bg-purple-500/10 p-4 rounded-full mb-4 self-center">
            <Ionicons name="restaurant-outline" size={48} color="#a855f7" />
          </View>
          
          <Text className="text-lg text-purple-300 mb-2 text-center font-semibold">
            {searchQuery ? 'No restaurants found' : 'No restaurants available'}
          </Text>
          
          {searchQuery ? (
            <Text className="text-purple-400/70 text-center">
              Try searching for "{searchQuery}" with different keywords
            </Text>
          ) : (
            <Text className="text-purple-400/70 text-center">
              No restaurants are available in your area right now
            </Text>
          )}
        </View>
      </Animated.View>
    );
  }

  // Success State - Render Restaurant List
  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      {/* Header Section */}
      <View className="mb-4 px-4">
        {!searchQuery ? (
          <>
            {/* Default Title */}
            <View className="flex-row items-center">
              <Animated.View 
                className="w-2 h-2 bg-pink-500 rounded-full mr-3"
                style={{ opacity: glowOpacity }}
              />
              
              <Text className="text-xl font-bold">
                <Text className="text-purple-300">Restaurants</Text>
                <Text className="text-pink-400"> near you</Text>
              </Text>
              
              <Animated.View 
                className="flex-1 h-0.5 bg-gradient-to-r from-purple-500/30 to-transparent ml-3"
                style={{ opacity: glowOpacity }}
              />
            </View>
            
            <Text className="text-sm text-purple-400/60 mt-1 ml-5">
              {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} available
            </Text>
          </>
        ) : (
          <>
            {/* Search Results Title */}
            <View className="flex-row items-center mb-2">
              <Ionicons name="search-outline" size={20} color="#a855f7" />
              <Text className="text-lg text-purple-300 font-semibold ml-2">
                Search Results
              </Text>
            </View>
            
            <Text className="text-sm text-purple-400/80">
              Found {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} for "{searchQuery}"
            </Text>
          </>
        )}
      </View>

      {/* Restaurant Cards List */}
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const cardAnim = cardAnimations[index] || fadeAnim;
          
          return (
            <Animated.View
              style={{
                opacity: cardAnim,
                transform: [{
                  translateY: cardAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  })
                }],
              }}
            >
              <RestaurantCard 
                restaurant={item} 
                onPress={() => handleRestaurantPress(item)}
              />
            </Animated.View>
          );
        }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        nestedScrollEnabled={true}
        contentContainerStyle={{ 
          paddingHorizontal: 16,
          paddingBottom: 20 
        }}
        ItemSeparatorComponent={() => (
          <View className="h-3 relative">
            <Animated.View 
              className="absolute inset-x-8 top-1/2 h-px bg-purple-600/20"
              style={{ opacity: glowOpacity }}
            />
          </View>
        )}
        // Pull to refresh functionality
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refetch}
            tintColor="#a855f7"
            colors={['#a855f7']}
            title="Pull to refresh"
            titleColor="#a855f7"
          />
        }
        // Performance optimizations
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={5}
        // Add loading footer when refreshing
        ListFooterComponent={() => 
          loading ? (
            <View className="py-4 items-center">
              <LoadingSpinner size="small" />
              <Text className="text-purple-400/60 text-sm mt-2">Loading more...</Text>
            </View>
          ) : null
        }
      />

     
    </Animated.View>
  );
};
