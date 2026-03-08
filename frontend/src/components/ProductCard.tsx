'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/api';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productId: number) => void;
  isLoggedIn?: boolean;
}

export function ProductCard({ product, onAddToCart, isLoggedIn }: ProductCardProps) {
  const price = parseFloat(String(product.price));
  return (
    <div className="bg-white rounded-lg shadow-card overflow-hidden hover:shadow-card-hover transition-all duration-200 border border-gray-100 group">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative h-52 bg-gray-50 overflow-hidden">
          <Image
            src={product.image_url || 'https://placehold.co/400x300/f5f5f5/999?text=No+Image'}
            alt={product.name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-200"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-900 line-clamp-2 hover:text-accent transition-colors">{product.name}</h3>
          {product.description && (
            <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.description}</p>
          )}
          <div className="mt-2 flex items-center gap-1">
            <span className="text-accent">★★★★★</span>
            <span className="text-gray-400 text-xs">(0)</span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xl font-bold text-primary">₹{price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            <span className="text-xs text-gray-500">FREE delivery</span>
          </div>
        </div>
      </Link>
      {isLoggedIn && (
        <div className="px-4 pb-4">
          <button
            onClick={(e) => { e.preventDefault(); onAddToCart?.(product.id); }}
            className="w-full py-2 bg-accent hover:bg-accent-hover text-primary font-medium rounded text-sm transition-colors"
          >
            Add to Cart
          </button>
        </div>
      )}
    </div>
  );
}
