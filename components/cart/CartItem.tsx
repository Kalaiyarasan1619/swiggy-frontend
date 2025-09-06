import { useCart } from '@/hooks/useCart';
import { colors } from '@/styles/colors';
import { CartItem as CartItemType } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    } else {
      removeItem(item.id);
    }
  };

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  return (
    <View className="bg-white p-4 border-b border-gray-100">
      <View className="flex-row">
        <View className="flex-1">
          <View className="flex-row items-center mb-2">
            <View className={`w-4 h-4 border-2 rounded mr-2 ${
              item.isVeg ? 'border-green-600' : 'border-red-600'
            }`}>
              <View className={`w-2 h-2 rounded-full m-0.5 ${
                item.isVeg ? 'bg-green-600' : 'bg-red-600'
              }`} />
            </View>
            <Text className="text-base font-medium">{item.name}</Text>
          </View>

          <Text className="text-secondary text-sm mb-2">{item.restaurantName}</Text>
          <Text className="text-base font-semibold">₹{item.price * item.quantity}</Text>
        </View>

        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={handleDecrease}
            className="w-8 h-8 border border-gray-300 rounded items-center justify-center"
          >
            <Ionicons name="remove" size={16} color={colors.text} />
          </TouchableOpacity>
          
          <Text className="mx-4 font-semibold">{item.quantity}</Text>
          
          <TouchableOpacity
            onPress={handleIncrease}
            className="w-8 h-8 border border-gray-300 rounded items-center justify-center"
          >
            <Ionicons name="add" size={16} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
