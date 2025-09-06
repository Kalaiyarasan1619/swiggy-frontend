import { FoodItem } from './food';

export interface CartItem extends FoodItem {
  quantity: number;
  customizations?: Customization[];
}

export interface Customization {
  id: string;
  name: string;
  price: number;
}

export interface CartSummary {
  itemTotal: number;
  deliveryFee: number;
  taxes: number;
  discount: number;
  total: number;
}
