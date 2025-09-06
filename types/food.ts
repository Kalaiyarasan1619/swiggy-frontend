export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  restaurantId: string;
  restaurantName: string;
  isVeg: boolean;
  rating: number;
  preparationTime: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description?: string;
}
