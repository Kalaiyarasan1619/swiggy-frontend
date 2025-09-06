import { useCart } from '@/hooks/useCart';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const CartButton: React.FC = () => {
  const { items, summary } = useCart();

  if (items.length === 0) return null;

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View className="absolute bottom-0 left-0 right-0 p-4">
      <TouchableOpacity
        onPress={() => router.push('/cart')}
        className="bg-primary rounded-lg p-4 flex-row justify-between items-center shadow-floating"
      >
        <View>
          <Text className="text-white font-semibold">
            {totalItems} item{totalItems > 1 ? 's' : ''}
          </Text>
          <Text className="text-white text-sm opacity-90">Tap to view cart</Text>
        </View>
        
        <Text className="text-white font-semibold text-lg">
          ₹{summary.total.toFixed(0)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
