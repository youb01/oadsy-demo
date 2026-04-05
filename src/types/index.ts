export interface Scent {
  id: string;
  name: string;
  description: string;
  notes: string[];
  color: string;
  emoji: string;
  image: string;
  character: string;
  strength: number; // 1–5
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  type: 'starter-kit' | 'navulling';
  price: number;
  originalPrice?: number;
  availableScents: string[];
  images: string[];
  badge?: 'SALE' | 'BESTSELLER' | 'NIEUW' | 'UITVERKOCHT';
  inStock: boolean;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  features: string[];
}

export interface Bundle {
  id: string;
  label: string;
  quantity: number;
  price: number;
  originalPrice: number;
  savingsPercent: number;
  badge?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  scentId: string;
  scentName: string;
  quantity: number;
  bundleSize: number;
  price: number;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  productName: string;
}
