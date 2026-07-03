export type GoldPurity = '24K (999)' | '22K (916)' | '18K (750)' | '14K (585)';

export type AvailabilityStatus = 'In Stock' | 'Made to Order' | 'Out of Stock';

export type ProductCategory = 
  | 'Necklaces'
  | 'Chains'
  | 'Rings'
  | 'Earrings'
  | 'Bangles'
  | 'Bracelets'
  | 'Pendants'
  | 'Bridal Collections'
  | "Men's Jewellery"
  | 'Kids Jewellery'
  | 'Coins'
  | 'Custom Jewellery';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  weightGrams: number;
  purity: GoldPurity;
  description: string;
  images: string[];
  trending: boolean;
  bestseller: boolean;
  newArrival: boolean;
  availability: AvailabilityStatus;
  makingChargePercent: number;
  gemstones?: string;
  metalType: 'Yellow Gold' | 'Rose Gold' | 'White Gold' | 'Two-Tone Gold';
  createdAt: string;
  updatedAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  productId?: string;
  productName?: string;
  productSKU?: string;
  type: 'General Inquiry' | 'Product Quote' | 'Custom Order' | 'VIP Appointment';
  status: 'New' | 'Contacted' | 'Closed';
  createdAt: string;
}

export interface GoldRates {
  rate24KPerGram: number;
  rate22KPerGram: number;
  rate18KPerGram: number;
  currency: string;
  lastUpdated: string;
}

export interface AdminUser {
  username: string;
  role: string;
  token?: string;
}

export interface CustomOrderRequest {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  category: string;
  preferredPurity: GoldPurity;
  targetWeightGrams: number;
  budgetUSD: number;
  description: string;
  referenceImageUrl?: string;
  status: 'Pending Review' | 'In Consultation' | 'In Crafting' | 'Completed';
  createdAt: string;
}

export interface AIStylingRecommendation {
  recommendedItemIds: string[];
  stylingAdvice: string;
  matchingOccasion: string;
  careTips: string;
}
