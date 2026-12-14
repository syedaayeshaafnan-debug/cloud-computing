export type ProductCategory =
  | 'Botanical Sparklers'
  | 'Craft Sodas'
  | 'Tasting Packs';

export type PackSizeId = 'single' | 'pack-6' | 'pack-12';

export interface PackOption {
  id: PackSizeId;
  label: string;
  unitsLabel: string;
  price: number;
  savingsNote?: string;
}

export interface NutritionFact {
  label: string;
  perServing: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  format: string;
  shortNote: string;
  description: string;
  tastingNotes: string[];
  ingredients: string;
  servingSuggestion: string;
  originSourcing: string;
  carbonationProfile: string;
  foodPairings: string[];
  shelfLifeAndStorage: string;
  imageUrl?: string;
  artworkVariant?: 'blush-flight' | 'atelier-case';
  availability: 'In Stock' | 'Small Batch';
  featured?: boolean;
  packOptions: PackOption[];
  nutrition: NutritionFact[];
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  format: string;
  packId: PackSizeId;
  packLabel: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  artworkVariant?: 'blush-flight' | 'atelier-case';
}

export interface CustomerOrderDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  deliverySlot: 'Morning (9 AM - 1 PM)' | 'Afternoon (1 PM - 5 PM)' | 'Evening (5 PM - 8 PM)';
  notes: string;
}

export interface OrderConfirmation {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CustomerOrderDetails;
  whatsappUrl: string;
  formattedMessage: string;
}

export type PageRoute =
  | { page: 'home' }
  | { page: 'shop' }
  | { page: 'product'; slug: string }
  | { page: 'story' }
  | { page: 'wholesale' }
  | { page: 'contact' }
  | { page: 'checkout' };
