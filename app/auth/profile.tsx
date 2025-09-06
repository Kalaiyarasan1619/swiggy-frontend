import { useAuth } from '@/context/AuthContext';
import { colors } from '@/styles/colors';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Updates from 'expo-updates'; // ⬅️ Import Updates
import React from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const { user, isAuthenticated, logout, isLoading } = useAuth();

  // 🔹 FULL app reload handler
  const handleRefresh = async () => {
    try {
      await Updates.reloadAsync();
    } catch (error) {
      console.log('App reload failed:', error);
    }
  };

  const menuItems = [
    { icon: 'person-outline', title: 'Edit Profile', route: '/profile/edit' },
    { icon: 'location-outline', title: 'Addresses', route: '/profile/addresses' },
    { icon: 'card-outline', title: 'Payment Methods', route: '/profile/payments' },
    { icon: 'receipt-outline', title: 'Order History', route: '/profile/orders' },
    { icon: 'help-circle-outline', title: 'Help & Support', route: '/profile/help' },
    { icon: 'settings-outline', title: 'Settings', route: '/profile/settings' },
  ];

  // Loading state
  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color={colors.primary} />
          <Text className="mt-4 text-secondary">Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Not authenticated state
  if (!isAuthenticated) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        {/* Header */}
        <View className="flex-row justify-between items-center p-4 bg-white border-b border-gray-200">
          <Text className="text-xl font-bold">Profile</Text>
          <TouchableOpacity onPress={handleRefresh}>
            <Ionicons name="refresh-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View className="flex-1 justify-center items-center p-4">
          <Ionicons name="person-circle-outline" size={100} color={colors.secondary} />
          <Text className="text-xl font-semibold mt-4 mb-2">Welcome to SwiggyClone</Text>
          <Text className="text-secondary text-center mb-6">
            Sign in to access your profile and orders
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/auth/login')}
            className="bg-primary px-8 py-3 rounded-lg"
          >
            <Text className="text-white font-semibold">Sign In</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Authenticated state
  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Header */}
      <View className="flex-row justify-between items-center p-4 bg-white border-b border-gray-200">
        <Text className="text-xl font-bold">Profile</Text>
        <TouchableOpacity onPress={handleRefresh}>
          <Ionicons name="refresh-outline" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View className="bg-white p-6 mb-4">
          <View className="flex-row items-center">
            <View className="w-16 h-16 bg-primary rounded-full items-center justify-center">
              <Text className="text-white text-xl font-bold">
                {user?.name?.charAt(0)?.toUpperCase() ||
                  user?.username?.charAt(0)?.toUpperCase() ||
                  'U'}
              </Text>
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-xl font-semibold">
                {user?.name || user?.username || 'User'}
              </Text>
              <Text className="text-secondary">{user?.email || 'No email'}</Text>
              {user?.phone && <Text className="text-secondary">{user.phone}</Text>}
              {user?.roles && user.roles.length > 0 && (
                <Text className="text-secondary text-sm">
                  Role: {user.roles.map(role => role.replace('ROLE_', '')).join(', ')}
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View className="bg-white mb-4">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => router.push(item.route as any)}
              className="flex-row items-center p-4 border-b border-gray-100"
            >
              <Ionicons name={item.icon as any} size={24} color={colors.secondary} />
              <Text className="ml-4 flex-1 text-base">{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <View className="bg-white p-4 mb-4">
          <TouchableOpacity
            onPress={logout}
            className="flex-row items-center justify-center p-4 border border-red-200 rounded-lg bg-red-50"
          >
            <Ionicons name="log-out-outline" size={24} color={colors.error} />
            <Text className="ml-2 text-red-600 font-semibold">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
