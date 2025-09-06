// context/AuthContext.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from 'expo-router';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// const API_BASE_URL = "http://10.36.49.253:8080/api";
const API_BASE_URL = 'https://swiggy-backend-wgqs.onrender.com/api'; // Your API URL here

interface User {
  id: number;
  username: string;
  email: string;
  name: string;
  roles: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      console.log("Checking auth status...");
      const token = await AsyncStorage.getItem("token");
      const userData = await AsyncStorage.getItem("userData");
      
      console.log("Token exists:", !!token);
      console.log("UserData from storage:", userData);
      
      if (token && userData) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        const parsedUser = JSON.parse(userData);
        console.log("Parsed user:", parsedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } else {
        console.log("No token or userData found");
      }
    } catch (error) {
      console.error("Check auth status error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      console.log("Login attempt for:", email);
      
      const response = await axios.post(`${API_BASE_URL}/auth/signin`, {
        email, 
        password
      });

      console.log("Login response:", response.data);
      
      const { token, id, username, email: userEmail, roles } = response.data;
      
      if (token) {
        // Store token
        await AsyncStorage.setItem("token", token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Create user object
        const userData: User = {
          id: id,
          username: username,
          email: userEmail,
          name: username, // Using username as display name
          roles: roles
        };
        
        console.log("Saving userData:", userData);
        
        // Store user data
        await AsyncStorage.setItem("userData", JSON.stringify(userData));
        
        // Verify save
        const savedData = await AsyncStorage.getItem("userData");
        console.log("Verified saved data:", savedData);
        
        setUser(userData);
        setIsAuthenticated(true);
        
        console.log("User state set:", userData);
      }

      return response.data;
    } catch (error: any) {
      console.error("Login error:", error.response?.data || error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      console.log("Logging out...");
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("userData");
      delete axios.defaults.headers.common['Authorization'];
      setUser(null);
      setIsAuthenticated(false);
      router.replace('/auth/login');
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isLoading,
    isAuthenticated
  };

  console.log("Current auth state:", { user, isAuthenticated, isLoading });

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
