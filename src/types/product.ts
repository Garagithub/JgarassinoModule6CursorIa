// Product-related TypeScript types

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number; // For showing discounts
  currency?: string;
  image: string;
  rating: number; // 0-5
  reviewCount: number;
  category?: string;
  inStock?: boolean;
  badge?: string; // "New", "Sale", "Bestseller", etc.
  discount?: number; // Percentage discount
}

export interface ProductCardAction {
  onAddToCart?: (product: Product) => void;
  onImageClick?: (product: Product) => void;
  onTitleClick?: (product: Product) => void;
  onWishlist?: (product: Product) => void;
}
