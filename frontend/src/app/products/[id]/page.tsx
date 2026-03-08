'use client';

import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { products as productsApi, Product, cart } from '@/lib/api';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    productsApi.get(String(params.id)).then(setProduct).catch(() => setProduct(null)).finally(() => setLoading(false));
  }, [params.id]);

  const handleAddToCart = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    cart.add(product!.id, qty, token).then(() => router.push('/cart')).catch(alert);
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!product) return <div className="text-center py-12">Product not found</div>;

  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
      <div className="relative w-full md:w-1/2 h-80 bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={product.image_url || 'https://placehold.co/400x300?text=No+Image'}
          alt={product.name}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <p className="text-xl text-accent font-semibold mb-4">₹{parseFloat(String(product.price)).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
        <p className="text-gray-600 mb-6">{product.description}</p>
        <div className="flex items-center gap-4 mb-6">
          <label>Quantity:</label>
          <input
            type="number"
            min={1}
            max={product.stock}
            value={qty}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 px-2 py-1 border rounded"
          />
          <span className="text-gray-500">In stock: {product.stock}</span>
        </div>
        <button
          onClick={handleAddToCart}
          className="bg-secondary hover:bg-accent text-primary px-6 py-3 rounded font-semibold"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
