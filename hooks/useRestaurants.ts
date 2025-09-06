import { MenuItem, Restaurant } from '@/types';
import { useCallback, useEffect, useState } from 'react';

// Update this URL based on your setup
// const API_BASE_URL = 'http://10.0.2.2:8080/api'; // Android emulator
// const API_BASE_URL = 'http://10.36.49.253:8080/api'; // iOS simulator  
const API_BASE_URL = 'https://swiggy-backend-wgqs.onrender.com/api'; // Your API URL here
// const API_BASE_URL = 'http://YOUR_IP_ADDRESS:8080/api'; // Physical device

export const useRestaurants = (searchQuery?: string) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      let url = `${API_BASE_URL}/restaurants`;
      
      // If there's a search query, use the search endpoint
      if (searchQuery && searchQuery.trim()) {
        url = `${API_BASE_URL}/restaurants/search?query=${encodeURIComponent(searchQuery.trim())}`;
      }
      
      console.log('🔄 Fetching restaurants from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: Restaurant[] = await response.json();
      console.log('✅ Successfully fetched', data.length, 'restaurants');
      
      setRestaurants(data);
    } catch (err) {
      console.error('❌ Error fetching restaurants:', err);
      let errorMessage = 'Failed to load restaurants';
      
      if (err instanceof Error) {
        if (err.message.includes('Network')) {
          errorMessage = 'Network error. Please check your internet connection.';
        } else if (err.message.includes('timeout')) {
          errorMessage = 'Request timed out. Please try again.';
        } else {
          errorMessage = err.message;
        }
      }
      
      setError(errorMessage);
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  const refetch = useCallback(() => {
    console.log('🔄 Refetching restaurants...');
    fetchRestaurants();
  }, [fetchRestaurants]);

  return { 
    restaurants, 
    loading, 
    error,
    refetch 
  };
};

// Hook for getting promoted restaurants
export const usePromotedRestaurants = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPromotedRestaurants = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const url = `${API_BASE_URL}/restaurants/promoted`;
      console.log('🔄 Fetching promoted restaurants from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: Restaurant[] = await response.json();
      console.log('✅ Successfully fetched', data.length, 'promoted restaurants');
      
      setRestaurants(data);
    } catch (err) {
      console.error('❌ Error fetching promoted restaurants:', err);
      setError(err instanceof Error ? err.message : 'Failed to load promoted restaurants');
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPromotedRestaurants();
  }, [fetchPromotedRestaurants]);

  return { 
    restaurants, 
    loading, 
    error,
    refetch: fetchPromotedRestaurants 
  };
};

// Hook for getting restaurants by cuisine
export const useRestaurantsByCuisine = (cuisine: string) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRestaurantsByCuisine = useCallback(async () => {
    if (!cuisine.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const url = `${API_BASE_URL}/restaurants/cuisine/${encodeURIComponent(cuisine)}`;
      console.log('🔄 Fetching restaurants by cuisine from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: Restaurant[] = await response.json();
      console.log('✅ Successfully fetched', data.length, `restaurants for ${cuisine} cuisine`);
      
      setRestaurants(data);
    } catch (err) {
      console.error('❌ Error fetching restaurants by cuisine:', err);
      setError(err instanceof Error ? err.message : 'Failed to load restaurants');
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  }, [cuisine]);

  useEffect(() => {
    fetchRestaurantsByCuisine();
  }, [fetchRestaurantsByCuisine]);

  return { 
    restaurants, 
    loading, 
    error,
    refetch: fetchRestaurantsByCuisine 
  };
};

// Hook for getting restaurant by ID
export const useRestaurantById = (id: string) => {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRestaurant = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const url = `${API_BASE_URL}/restaurants/${id}`;
      console.log('🔄 Fetching restaurant details from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: Restaurant = await response.json();
      console.log('✅ Successfully fetched restaurant:', data.name);
      
      setRestaurant(data);
    } catch (err) {
      console.error('❌ Error fetching restaurant:', err);
      setError(err instanceof Error ? err.message : 'Failed to load restaurant');
      setRestaurant(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRestaurant();
  }, [fetchRestaurant]);

  return { 
    restaurant, 
    loading, 
    error,
    refetch: fetchRestaurant 
  };
};

// Hook for getting restaurant menu
export const useRestaurantMenu = (restaurantId: string) => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMenu = useCallback(async () => {
    if (!restaurantId) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const url = `${API_BASE_URL}/restaurants/${restaurantId}/menu`;
      console.log('🔄 Fetching restaurant menu from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: MenuItem[] = await response.json();
      console.log('✅ Successfully fetched', data.length, 'menu items');
      
      setMenu(data);
    } catch (err) {
      console.error('❌ Error fetching menu:', err);
      setError(err instanceof Error ? err.message : 'Failed to load menu');
      setMenu([]);
    } finally {
      setLoading(false);
    }
  }, [restaurantId]);

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  return { 
    menu, 
    loading, 
    error,
    refetch: fetchMenu 
  };
};

// Hook for getting restaurants by rating
export const useRestaurantsByRating = (minRating: number = 4.0) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRestaurantsByRating = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const url = `${API_BASE_URL}/restaurants/rating?minRating=${minRating}`;
      console.log('🔄 Fetching restaurants by rating from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: Restaurant[] = await response.json();
      console.log('✅ Successfully fetched', data.length, `restaurants with rating >= ${minRating}`);
      
      setRestaurants(data);
    } catch (err) {
      console.error('❌ Error fetching restaurants by rating:', err);
      setError(err instanceof Error ? err.message : 'Failed to load restaurants');
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  }, [minRating]);

  useEffect(() => {
    fetchRestaurantsByRating();
  }, [fetchRestaurantsByRating]);

  return { 
    restaurants, 
    loading, 
    error,
    refetch: fetchRestaurantsByRating 
  };
};

// Hook for getting restaurants with discounts
export const useRestaurantsWithDiscounts = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRestaurantsWithDiscounts = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const url = `${API_BASE_URL}/restaurants/discounts`;
      console.log('🔄 Fetching restaurants with discounts from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: Restaurant[] = await response.json();
      console.log('✅ Successfully fetched', data.length, 'restaurants with discounts');
      
      setRestaurants(data);
    } catch (err) {
      console.error('❌ Error fetching restaurants with discounts:', err);
      setError(err instanceof Error ? err.message : 'Failed to load restaurants');
      setRestaurants([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRestaurantsWithDiscounts();
  }, [fetchRestaurantsWithDiscounts]);

  return { 
    restaurants, 
    loading, 
    error,
    refetch: fetchRestaurantsWithDiscounts 
  };
};
