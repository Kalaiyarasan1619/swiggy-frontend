// hooks/useAuth.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useEffect, useState } from "react";

// const API_BASE_URL = "http://10.36.49.253:8080/api";
const API_BASE_URL = 'https://swiggy-backend-wgqs.onrender.com/api'; // Your API URL here

export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication status on hook mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      const userData = await AsyncStorage.getItem("userData");
      
      if (token && userData) {
        // Set axios default header
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Set user from stored data
        setUser(JSON.parse(userData));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Check auth status error:", error);
      setIsAuthenticated(false);
    }
  };

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/signin`, {
        email, 
        password
      });

      const { token, id, username, email: userEmail, roles } = response.data;

      console.log(response.data, "User Login Details");
      
      if (token) {
        // Store token
        await AsyncStorage.setItem("token", token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Create user object from response
        const userData = {
          id,
          username,
          email: userEmail,
          name: username, // Using username as name for display
          roles
        };
        
        // Store user data
        await AsyncStorage.setItem("userData", JSON.stringify(userData));
        
        // Update state
        setUser(userData);
        setIsAuthenticated(true);
      }

      return response.data;
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Clear storage
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("userData");
      
      // Clear axios header
      delete axios.defaults.headers.common['Authorization'];
      
      // Update state
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return { 
    login, 
    logout,
    user, 
    isAuthenticated, 
    isLoading,
    checkAuthStatus
  };
}
