import { MenuItem } from "@/types";
import { useCallback, useEffect, useState } from "react";

// const API_BASE_URL = "http://10.36.49.253:8080/api";
const API_BASE_URL = 'https://swiggy-backend-wgqs.onrender.com/api'; // Your API URL here

export const useMenuItems = (restaurantId?: string) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMenuItems = useCallback(async () => {
    if (!restaurantId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/menu-items/restaurant/${restaurantId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: MenuItem[] = await response.json();
      setMenuItems(data);
    } catch (err) {
      console.error("❌ Error fetching menuItems:", err);
      setError(err instanceof Error ? err.message : "Failed to load menu items");
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  }, [restaurantId]);

  useEffect(() => {
    fetchMenuItems();
  }, [fetchMenuItems]);

  return { menuItems, loading, error, refetch: fetchMenuItems };
};
