// types/index.ts
export interface Restaurant {
  id: string | number;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  cuisine: string[];
  costForTwo: number;
  distance: string;
  promoted?: boolean;
  discount?: string;
  description?: string;
  address?: string;
  phone?: string;
}

export interface MenuItem {
  id: string | number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  bestseller?: boolean;
  rating?: number;
}


export interface RestaurantDetails extends Restaurant {
  description: string;
  menu: MenuItem[];
  address: string;
  phone: string;
}

// export interface MenuItem {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   image?: string;
//   category: string;
//   isVeg: boolean;
//   rating?: number;
//   bestseller?: boolean;
// }
