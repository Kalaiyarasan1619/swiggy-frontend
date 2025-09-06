import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';
import { CustomButton } from '@/components/common/CustomButton';
import { useCart } from '@/hooks/useCart';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen() {
  const { items, summary, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 justify-center items-center p-4">
          <Text className="text-xl font-semibold text-secondary mb-2">
            Your cart is empty
          </Text>
          <Text className="text-secondary text-center">
            Add some delicious food from restaurants
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1">
        <View className="p-4 bg-white border-b border-gray-200">
          <Text className="text-xl font-semibold">Cart</Text>
          <Text className="text-secondary">{items.length} items</Text>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="bg-white mb-4">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </View>

          <CartSummary summary={summary} />
        </ScrollView>

        <View className="p-4 bg-white border-t border-gray-200">
          <CustomButton
            title={`Proceed to Checkout • ₹${summary.total}`}
            onPress={() => {/* Handle checkout */}}
            className="mb-2"
          />
          <CustomButton
            title="Clear Cart"
            onPress={clearCart}
            variant="secondary"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
