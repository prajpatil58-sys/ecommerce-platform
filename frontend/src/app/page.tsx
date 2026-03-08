'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { products as productsApi, Product } from '@/lib/api';
import { ProductCard } from '@/components/ProductCard';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Sports', 'Books', 'Toys'];

export default function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') setIsLoggedIn(!!localStorage.getItem('token'));
  }, []);

  useEffect(() => {
    const s = searchParams.get('search') || '';
    const c = searchParams.get('category') || '';
    setLoading(true);
    productsApi
      .list({ search: s || undefined, category: c === 'All' ? undefined : c || undefined })
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const handleAddToCart = (productId: number) => {
    const token = localStorage.getItem('token');
    if (!token) return;
    const api = require('@/lib/api').cart;
    api.add(productId, 1, token).then(() => {}).catch(alert);
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-6">
        {/* Category pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => {
                const params = new URLSearchParams(searchParams.toString());
                if (c === 'All') params.delete('category');
                else params.set('category', c);
                router.push(`/?${params.toString()}`);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                (c === 'All' && !searchParams.get('category')) || searchParams.get('category') === c
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-card">
            <svg className="mx-auto h-24 w-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h2 className="mt-4 text-xl font-semibold text-gray-900">No products yet</h2>
            <p className="mt-2 text-gray-500 max-w-md mx-auto">
              The catalog is empty. Admins can add products through the API. Register and browse when products are available.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl font-semibold text-gray-900">
                {searchParams.get('search') || searchParams.get('category') ? 'Search Results' : 'All Products'}
              </h1>
              <span className="text-gray-500 text-sm">{products.length} products</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={handleAddToCart}
                  isLoggedIn={isLoggedIn}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
