import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAuth } from '@/hooks/useAuth';
import { validateEmail } from '@/utils/validation';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as Updates from 'expo-updates'; // ⬅️ Import Updates
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);


  const handleLogin = async () => {
    if (!validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
 try {
    const result = await login(email, password);
    console.log(result, "User Login Details");

    if (!result.token) {
        Alert.alert('Error', 'Invalid email or password.');
        return;
    }

    await AsyncStorage.setItem("token", result.token);

    // Check user data before storing
    if (result.user) {
        await AsyncStorage.setItem("userData", JSON.stringify(result.user));
    } else {
        console.warn("No user data returned from login");
    }

    // Optional: verify stored data
    const token = await AsyncStorage.getItem("token");
    const user = await AsyncStorage.getItem("userData");
    console.log(token, "Token stored -----------");
    console.log(user, "User stored -----------");

    Updates.reloadAsync(); // Full app reload after login

    // router.replace('/(tabs)/profile');

} catch (error) {
    console.log(error);
    Alert.alert('Error', 'Login failed. Please try again.');
}

  };

  return (
    <LinearGradient
      colors={['#0d0d0d', '#1a0026']}
      className="flex-1"
    >
      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          className="flex-1"
        >
          <View className="flex-1 justify-center px-6">
            {/* Glass Card */}
            <View className="bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
              <Text
                className="text-4xl font-extrabold text-center text-white mb-10 tracking-wider"
                style={{
                  textShadowColor: 'rgba(236, 72, 153, 0.8)',
                  textShadowOffset: { width: 0, height: 0 },
                  textShadowRadius: 12,
                }}
              >
                Welcome Back
              </Text>

              {/* Email Input */}
              <View className="mb-6">
                <Text className="text-sm font-medium mb-2 text-pink-200">Email</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor="#aaa"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="bg-black/40 border border-pink-500 rounded-xl p-4 text-white"
                />
              </View>

              {/* Password Input */}
<View className="mb-8">
  <Text className="text-sm font-medium mb-2 text-pink-200">Password</Text>
  <View className="flex-row items-center bg-black/40 border border-pink-500 rounded-xl">
    <TextInput
      value={password}
      onChangeText={setPassword}
      placeholder="Enter your password"
      placeholderTextColor="#aaa"
      secureTextEntry={!showPassword}   // 👈 toggle here
      className="flex-1 p-4 text-white"
    />
    <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="pr-4">
      <MaterialCommunityIcons
        name={showPassword ? "eye-off" : "eye"}
        size={24}
        color="white"
      />
    </TouchableOpacity>
  </View>
</View>


              {/* Login Button */}
              <TouchableOpacity
                onPress={handleLogin}
                disabled={isLoading}
                className="rounded-xl overflow-hidden mb-6"
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={['#ec4899', '#9333ea']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="p-4"
                >
                  {isLoading ? (
                    <LoadingSpinner color="white" />
                  ) : (
                    <Text className="text-white text-center font-bold text-lg tracking-wide">
                      Login
                    </Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              {/* Signup link */}
              <TouchableOpacity onPress={() => router.push('/auth/signup')}>
                <Text className="text-center text-pink-400 font-medium">
                  Don’t have an account? <Text className="underline">Sign Up</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}
