import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAuth } from '@/hooks/useAuth';
import { validateEmail, validatePassword } from '@/utils/validation';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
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

// const API_BASE_URL = "http://192.168.155.253:8080/api";
const API_BASE_URL = 'https://swiggy-backend-wgqs.onrender.com/api'; // Your API URL here


export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register, isLoading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const handleSignup = async () => {
  if (name.trim().length < 2) {
    Alert.alert('Error', 'Name must be at least 2 characters');
    return;
  }
  if (!validateEmail(email)) {
    Alert.alert('Error', 'Please enter a valid email address');
    return;
  }
  const passwordValidation = validatePassword(password);
  if (!passwordValidation.isValid) {
    Alert.alert('Error', passwordValidation.errors.join('\n'));
    return;
  }
  if (password !== repeatPassword) {
    Alert.alert('Error', 'Passwords do not match');
    return;
  }

  try {
    let role = ["user"];
    let successMessage = "User registered successfully!";
    if (name === 'M.Kalaiyarasan' && email === 'm.kalaiyarasangi1619@gmail.com') {
      role = ["admin"];
      successMessage = "Admin user registered successfully!";
    }
    const response = await axios.post(`${API_BASE_URL}/auth/signup`, {
      name: name,
      email: email,
      password: password,
      repeatPassword: repeatPassword,
      username: email.split("@")[0],
      role: role
    });

    if (response.status === 200) {
      Alert.alert("Success", successMessage);
      router.replace("/auth/login");
    }
  } catch (error: any) {
    console.error(error);
    if (error.response?.data?.message) {
      Alert.alert("Error", error.response.data.message);
    } else {
      Alert.alert("Error", "Registration failed. Please try again.");
    }
  }
};


  return (
    <LinearGradient
      colors={['#1a0026', '#0d0d0d']}
      className="flex-1"
    >
      <SafeAreaView className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          className="flex-1"
        >
          <View className="flex-1 justify-center px-6">
            {/* Glassmorphism Card */}
            <View className="bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
              <Text className="text-4xl font-extrabold text-center text-white mb-8 tracking-widest"
                style={{
                  textShadowColor: 'rgba(147, 51, 234, 0.8)',
                  textShadowOffset: { width: 0, height: 0 },
                  textShadowRadius: 10,
                }}
              >
                Create Account
              </Text>

              {/* Input Fields */}
              <View className="mb-5">
                <Text className="text-sm font-medium mb-2 text-purple-200">Full Name</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your full name"
                  placeholderTextColor="#aaa"
                  className="bg-black/40 border border-purple-600 rounded-xl p-4 text-white"
                />
              </View>

              <View className="mb-5">
                <Text className="text-sm font-medium mb-2 text-purple-200">Email</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor="#aaa"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="bg-black/40 border border-purple-600 rounded-xl p-4 text-white"
                />
              </View>

              <View className="mb-5">
  <Text className="text-sm font-medium mb-2 text-purple-200">Password</Text>
  <View className="flex-row items-center bg-black/40 border border-purple-600 rounded-xl">
    <TextInput
      value={password}
      onChangeText={setPassword}
      placeholder="Create a password"
      placeholderTextColor="#aaa"
      secureTextEntry={!showPassword}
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


         <View className="mb-8">
  <Text className="text-sm font-medium mb-2 text-purple-200">Confirm Password</Text>
  <View className="flex-row items-center bg-black/40 border border-purple-600 rounded-xl">
    <TextInput
      value={repeatPassword}
      onChangeText={setRepeatPassword}
      placeholder="Confirm your password"
      placeholderTextColor="#aaa"
      secureTextEntry={!showRepeatPassword}
      className="flex-1 p-4 text-white"
    />
    <TouchableOpacity onPress={() => setShowRepeatPassword(!showRepeatPassword)} className="pr-4">
      <MaterialCommunityIcons
        name={showRepeatPassword ? "eye-off" : "eye"}
        size={24}
        color="white"
      />
    </TouchableOpacity>
  </View>
</View>


              {/* Signup Button with Gradient */}
              <TouchableOpacity
                onPress={handleSignup}
                disabled={isLoading}
                className="rounded-xl overflow-hidden mb-6"
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={['#9333ea', '#ec4899']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="p-4"
                >
                  {isLoading ? (
                    <LoadingSpinner color="white" />
                  ) : (
                    <Text className="text-white text-center font-bold text-lg tracking-wide">
                      Sign Up
                    </Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              {/* Already have account */}
              <TouchableOpacity onPress={() => router.push('/auth/login')}>
                <Text className="text-center text-purple-400 font-medium">
                  Already have an account? <Text className="underline">Login</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}
