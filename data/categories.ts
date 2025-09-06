import { Category } from '@/types';

// const API_BASE_URL = 'http://10.36.49.253:8080'; // Your API URL here
const API_BASE_URL = 'https://swiggy-backend-wgqs.onrender.com'; // Your API URL here


export const categories = async (): Promise<Category[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/categories`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: Category[] = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error; // Re-throw to handle in component
  }
};

// Remove the hardcoded categories array completely
