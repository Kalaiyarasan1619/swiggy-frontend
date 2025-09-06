import { Category } from '@/types';
import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface CategoryCardProps {
  category: Category;
  onPress?: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onPress }) => {
  const [imageError, setImageError] = useState(false);

  // Use different images for different categories
  const categoryImages: { [key: string]: string } = {
    'Pizza': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdQUYkA7ZzmfKMjryir1JWINTNp0RvPuZf9w&s',
    'Burgers': 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&w=200&h=200&fit=crop',
    'Indian': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&w=200&h=200&fit=crop',
    'Chinese': 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&w=200&h=200&fit=crop',
    'Desserts': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&w=200&h=200&fit=crop',
    'Coffee': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9cDOs9cBwrZ2e52xwcx7uXlAeX57gRkApxQ&s',
    'Mexican':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxu3iZkyf9JYNNwxI6TtoRmIf8PnoFNO799Q&s',
    'Healthy':'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSbpQ6qIypgPLfmeMEGEfOIllx3PVUJLyZhQ&s',
  };

  const imageUrl = categoryImages[category.name] || categoryImages['Pizza'];

  return (
    <TouchableOpacity 
      onPress={onPress}
      className="items-center mx-2 w-20"
    >
      {!imageError ? (
        <Image
          source={{ uri: imageUrl }}
          className="w-16 h-16 rounded-full"
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View className="w-16 h-16 rounded-full bg-gray-200 justify-center items-center">
          <Text className="text-2xl">🍽️</Text>
        </View>
      )}
      <Text className="text-sm font-medium mt-2 text-center text-black">{category.name}</Text>
    </TouchableOpacity>
  );
};
