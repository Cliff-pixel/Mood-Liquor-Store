export interface Product {
  id: string;
  name: string;
  category: 
    | 'Whisky' 
    | 'Vodka' 
    | 'Gin' 
    | 'Rum' 
    | 'Tequila' 
    | 'Wines' 
    | 'Champagne' 
    | 'Beer and Cider' 
    | 'Spirits and Liqueurs' 
    | 'Mixers and Soft Drinks'
    | 'Cognac';
  price: number;
  volume: string;
  abv: string;
  image: string;
  description: string;
  tastingNotes: string[];
  stock: number;
  isFeatured?: boolean;
  createdAt: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  customerName: string;
  phone: string;
  address: string;
  notes?: string;
  paymentMethod: 'COD' | 'MobileMoney' | 'Card';
  status: 'Pending' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  createdAt: number;
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'KES';
