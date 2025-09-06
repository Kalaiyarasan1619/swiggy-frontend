import { MenuItem } from '@/types';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
 // gradient
import { FoodItem } from './FoodItem';

interface MenuSectionProps {
  menuItems: MenuItem[];
  restaurantId?: string;
  restaurantName?: string;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menuItems,
  restaurantId,
  restaurantName,
}) => {
  const sectionFadeAnim = useRef(new Animated.Value(0)).current;

  // Group items by category
  const groupedItems = menuItems.reduce((acc, item) => {
    const categoryName = item.category || 'Uncategorized';
    if (!acc[categoryName]) {
      acc[categoryName] = [];
    }
    acc[categoryName].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  // Dynamic animations for each category block
  const categoryAnimations = useRef(
    Object.keys(groupedItems).map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    Animated.timing(sectionFadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: false,
    }).start();

    if (Object.keys(groupedItems).length > 0) {
      const animations = categoryAnimations.map((anim, index) =>
        Animated.timing(anim, {
          toValue: 1,
          duration: 500,
          delay: index * 150,
          useNativeDriver: false,
        })
      );
      Animated.parallel(animations).start();
    }
  }, [menuItems, groupedItems]);

  return (
    <Animated.View className="bg-black py-4" style={{ opacity: sectionFadeAnim }}>
      {Object.entries(groupedItems).map(([category, items], index) => {
        const categoryAnim = categoryAnimations[index] || new Animated.Value(0);
        const translateY = categoryAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [30, 0],
        });
        const opacity = categoryAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
        });

        return (
          <Animated.View
            key={category}
            className="mb-6 mx-4 rounded-2xl overflow-hidden border-2 border-transparent shadow-xl"
            style={{
              opacity,
              transform: [{ translateY }],
              shadowColor: '#a855f7',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: opacity.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.4],
              }),
              shadowRadius: 15,
              elevation: opacity.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 15],
              }) as any,
              borderColor: opacity.interpolate({
                inputRange: [0, 1],
                outputRange: ['rgba(147, 51, 234, 0)', 'rgba(147, 51, 234, 0.5)'],
              }),
            }}
          >
            <LinearGradient
              colors={['rgba(88,28,135,0.4)', 'rgba(131,24,67,0.4)']}
              className="p-4 border-b border-purple-700/60"
            >
              <Text
                className="text-3xl font-extrabold text-white mb-1 tracking-wide"
                style={{
                  textShadowColor: 'rgba(147, 51, 234, 0.8)',
                  textShadowOffset: { width: 0, height: 0 },
                  textShadowRadius: 8,
                }}
              >
                {category}
              </Text>
              <Text className="text-gray-300 text-base">
                {items.length} mystical dishes
              </Text>
            </LinearGradient>

            {/* Menu Items for this category */}
            <View className="bg-gray-900/80">
              {items.map((item) => (
                <FoodItem
                  key={item.id}
                  item={item}
                  restaurantId={restaurantId}
                  restaurantName={restaurantName}
                />
              ))}
            </View>
          </Animated.View>
        );
      })}
    </Animated.View>
  );
};
