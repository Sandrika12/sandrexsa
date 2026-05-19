export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: string;
  rating: number;
  reviews: number;
  specs: string[];
}

export interface CartItem extends Product {
  quantity: number;
}
