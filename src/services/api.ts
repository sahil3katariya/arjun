import { Product, Inquiry, GoldRates, CustomOrderRequest, AIStylingRecommendation, ProductCategory, GoldPurity, AvailabilityStatus } from '../types';

export interface GetProductsParams {
  category?: string;
  purity?: string;
  minPrice?: number;
  maxPrice?: number;
  trending?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  search?: string;
  sort?: string;
  availability?: string;
}

export async function fetchProducts(params: GetProductsParams = {}): Promise<Product[]> {
  const query = new URLSearchParams();
  if (params.category) query.append('category', params.category);
  if (params.purity) query.append('purity', params.purity);
  if (params.minPrice) query.append('minPrice', params.minPrice.toString());
  if (params.maxPrice) query.append('maxPrice', params.maxPrice.toString());
  if (params.trending) query.append('trending', 'true');
  if (params.bestseller) query.append('bestseller', 'true');
  if (params.newArrival) query.append('newArrival', 'true');
  if (params.search) query.append('search', params.search);
  if (params.sort) query.append('sort', params.sort);
  if (params.availability) query.append('availability', params.availability);

  const res = await fetch(`/api/products?${query.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProductById(id: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`);
  if (!res.ok) throw new Error('Product not found');
  return res.json();
}

export async function fetchGoldRates(): Promise<GoldRates> {
  const res = await fetch('/api/gold-rates');
  if (!res.ok) throw new Error('Failed to fetch gold rates');
  return res.json();
}

export async function updateGoldRates(rates: Partial<GoldRates>, token: string): Promise<GoldRates> {
  const res = await fetch('/api/gold-rates', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(rates)
  });
  if (!res.ok) throw new Error('Failed to update gold rates');
  const data = await res.json();
  return data.rates;
}

export async function submitInquiry(data: Partial<Inquiry>): Promise<Inquiry> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to submit inquiry');
  const result = await res.json();
  return result.inquiry;
}

export async function submitCustomOrder(data: Partial<CustomOrderRequest>): Promise<CustomOrderRequest> {
  const res = await fetch('/api/custom-orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to submit custom order request');
  const result = await res.json();
  return result.order;
}

export async function adminLogin(username: string, password: string): Promise<{ token: string; admin: { username: string; role: string } }> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || 'Login failed');
  }
  return res.json();
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    const res = await fetch('/api/admin/verify', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchAdminInquiries(token: string): Promise<Inquiry[]> {
  const res = await fetch('/api/inquiries', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Failed to fetch inquiries');
  return res.json();
}

export async function updateInquiryStatus(id: string, status: 'New' | 'Contacted' | 'Closed', token: string): Promise<Inquiry> {
  const res = await fetch(`/api/inquiries/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Failed to update inquiry status');
  return res.json();
}

export async function addProduct(product: Partial<Product>, token: string): Promise<Product> {
  const res = await fetch('/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(product)
  });
  if (!res.ok) throw new Error('Failed to add product');
  return res.json();
}

export async function updateProduct(id: string, product: Partial<Product>, token: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(product)
  });
  if (!res.ok) throw new Error('Failed to update product');
  return res.json();
}

export async function deleteProduct(id: string, token: string): Promise<void> {
  const res = await fetch(`/api/products/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Failed to delete product');
}

export async function bulkDeleteProducts(ids: string[], token: string): Promise<void> {
  const res = await fetch('/api/products/bulk-delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ ids })
  });
  if (!res.ok) throw new Error('Failed to bulk delete products');
}

export async function uploadImage(file: File, token: string): Promise<string> {
  const formData = new FormData();
  formData.append('image', file);
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData
  });
  if (!res.ok) throw new Error('Failed to upload image');
  const data = await res.json();
  return data.url;
}

export async function getAIStylingAdvice(params: {
  occasion?: string;
  recipient?: string;
  stylePreference?: string;
  budgetUSD?: number;
}): Promise<AIStylingRecommendation> {
  const res = await fetch('/api/ai/styling-assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });
  if (!res.ok) throw new Error('Failed to get AI styling advice');
  return res.json();
}
