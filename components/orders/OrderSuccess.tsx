// OrderSuccess.tsx
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const OrderSuccess = () => {
  const navigation = useNavigation();
  const route = useRoute();
  

  return (
    <View className="flex-1 justify-center items-center bg-white p-4">
      <View className="bg-green-100 w-20 h-20 rounded-full justify-center items-center mb-6">
        <Text className="text-green-600 text-3xl">✓</Text>
      </View>
      
      <Text className="text-2xl font-bold text-center mb-4">Order Successful!</Text>
      <Text className="text-gray-600 text-center mb-8">
        Your order has been placed successfully and will be delivered soon.
      </Text>
      
  
      
      <TouchableOpacity
        // onPress={() => navigation.navigate('Home' as never)}
        className="bg-blue-600 py-3 px-8 rounded-lg mb-4"
      >
        <Text className="text-white text-lg font-semibold">Continue Shopping</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        // onPress={() => navigation.navigate('MyOrders' as never)}
        className="bg-gray-200 py-3 px-8 rounded-lg"
      >
        <Text className="text-gray-800 text-lg font-semibold">Track Order</Text>
      </TouchableOpacity>
    </View>
  );
};
