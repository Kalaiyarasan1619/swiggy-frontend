import { categories as fetchCategories } from '@/data/categories';
import { Category } from '@/types';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, FlatList, Text, View } from 'react-native';
import { CategoryCard } from './CategoryCard';

export const CategoryList: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const glowAnim = useRef(new Animated.Value(0)).current;
  const cardAnimations = useRef<Animated.Value[]>([]).current;

  useEffect(() => {
    // Fetch categories asynchronously
    const loadCategories = async () => {
      const data = await fetchCategories();
      setCategories(data);
      cardAnimations.length = 0;
      data.forEach(() => cardAnimations.push(new Animated.Value(0)));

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
    };

    loadCategories();

    // Glowing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);
  return (
    <View className="relative pb-4">
      {/* Neon Title with Glow */}
      <View className="mb-4 px-4">
        <LinearGradient
          colors={['transparent', 'rgba(147, 51, 234, 0.1)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="absolute inset-0"
        />
        
        <View className="flex-row items-center">
          <View className="mr-3">
            <Animated.View 
              className="w-3 h-3 bg-purple-500 rounded-full"
              style={{
                transform: [{
                  scale: glowAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1.2],
                  })
                }],
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.6, 1],
                })
              }}
            />
          </View>
          
          <Text className="text-2xl font-bold">
            <Text className="text-purple-400">What's on your</Text>
            <Text className="text-pink-400"> mind?</Text>
          </Text>
        </View>
      </View>

      {/* Categories with Fade Effect */}
      <View>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animated.View
              style={{
                opacity: cardAnimations[index],
                transform: [{
                  scale: cardAnimations[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  })
                }],
              }}
            >
              <CategoryCard 
                category={item} 
                onPress={() => console.log('Category pressed:', item.name)}
              />
            </Animated.View>
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ 
            paddingHorizontal: 16,
          }}
        />
      </View>
    </View>
  );
};
