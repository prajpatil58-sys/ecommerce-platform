// Empty = same origin (Next.js rewrites proxy /api to backend, or Ingress routes it)
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? '';

export async function api<T>(
  path: string,
  options?: RequestInit & { token?: string }
): Promise<T> {
  const { token, ...init } = options || {};
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const base = API_URL || '';
  const res = await fetch(`${base}/api${path}`, { ...init, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || res.statusText);
  }
  if (res.status === 204) return {} as T;
  return res.json();
}

export const auth = {
  login: (email: string, password: string) =>
    api<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (email: string, password: string, name: string) =>
    api<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),
};

export const products = {
  list: (params?: { search?: string; category?: string }) => {
    const q = new URLSearchParams(params as Record<string, string>).toString();
    return api<Product[]>(`/products${q ? `?${q}` : ''}`);
  },
  get: (id: string) => api<Product>(`/products/${id}`),
};

export const cart = {
  get: (token: string) => api<Cart>('/cart', { token }),
  add: (productId: number, quantity: number, token: string) =>
    api<Cart>('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
      token,
    }),
  update: (itemId: number, quantity: number, token: string) =>
    api<Cart>('/cart', {
      method: 'PUT',
      body: JSON.stringify({ itemId, quantity }),
      token,
    }),
};

export const orders = {
  list: (token: string) => api<Order[]>('/orders', { token }),
  create: (shippingAddress: string, token: string) =>
    api<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify({ shippingAddress }),
      token,
    }),
};

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image_url: string;
}

export interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  name: string;
  price: string;
  image_url: string;
}

export interface Cart {
  items: CartItem[];
  total: string;
}

export interface Order {
  id: number;
  total: string;
  status: string;
  created_at: string;
  items?: { product_name: string; quantity: number; price: string }[];
}
