import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated } from "react-native";

const AnimatedTabBarIcon = ({ name, color, focused, size }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (focused) {
      Animated.spring(scaleAnim, {
        toValue: 1.1,
        friction: 3,
        useNativeDriver: false,
      }).start();

      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: false,
      }).start();

      Animated.timing(glowAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [focused]);

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        position: "relative",
      }}
    >
      {/* Glow Effect */}
      <Animated.View
        style={{
          position: "absolute",
          top: -10,
          left: -10,
          right: -10,
          bottom: -10,
          backgroundColor: "#e879f9",
          borderRadius: 25,
          opacity: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 0.2],
          }),
        }}
      />
      <Ionicons name={name} size={size} color={color} />
    </Animated.View>
  );
};

export default function TabLayout() {
  const [showOrders, setShowOrders] = useState(false);

  useEffect(() => {
    const checkUserData = async () => {
      const userData = await AsyncStorage.getItem("userData");
      console.log(userData);
      if (userData) {
        setShowOrders(true); // ✅ show orders tab if user logged in
      } else {
        setShowOrders(false); // ❌ hide orders tab if no user
      }
    };

    checkUserData();
  }, []);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#e879f9", // Neon pink
        tabBarInactiveTintColor: "#9333ea60", // Faded purple
        tabBarStyle: {
          position: "absolute",
          backgroundColor: "transparent",
          borderTopWidth: 0,
          elevation: 0,
          height: 75,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarBackground: () => (
          <LinearGradient
            colors={["rgba(0,0,0,0.95)", "rgba(17,17,17,0.98)"]}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderTopWidth: 1,
              borderTopColor: "rgba(147, 51, 234, 0.3)",
            }}
          />
        ),
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          letterSpacing: 0.5,
          textTransform: "uppercase",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused, size }) => (
            <AnimatedTabBarIcon
              name="home"
              color={color}
              focused={focused}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, focused, size }) => (
            <AnimatedTabBarIcon
              name="search"
              color={color}
              focused={focused}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, focused, size }) => (
            <AnimatedTabBarIcon
              name="basket"
              color={color}
              focused={focused}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="login"
        options={{
          title: "Login",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="login" color={color} size={size} />
          ),
        }}
      />

      {/* ✅ Orders tab only if user logged in */}
      {showOrders && (
        <Tabs.Screen
          name="orders"
          options={{
            title: "Orders",
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons
                name="clipboard-list"
                color={color}
                size={size}
              />
            ),
          }}
        />
      )}
    </Tabs>
  );
}
