import { colors } from '@/styles/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFoundScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-center items-center p-6">
        <Ionicons name="restaurant-outline" size={100} color={colors.secondary} />
        <Text className="text-2xl font-bold mt-4 mb-2">Page Not Found</Text>
        <Text className="text-secondary text-center mb-8">
          Sorry, we couldn't find the page you're looking for.
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/')}
          className="bg-primary px-8 py-3 rounded-lg"
        >
          <Text className="text-white font-semibold">Go to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
