'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { cart as cartApi, Cart } from '@/lib/api';

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    cartApi.get(token).then(setCart).catch(() => router.push('/login'));
  }, [router]);

  const handleCheckout = () => {
    router.push('/checkout');
  };

  if (!cart) return <div className="text-center py-12">Loading cart...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      {cart.items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty. <a href="/" className="text-accent">Browse products</a></p>
      ) : (
        <div className="space-y-4">
          {cart.items.map((item) => (
            <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded shadow">
              <div className="relative w-20 h-20 bg-gray-100 rounded">
                <Image src={item.image_url || 'https://placehold.co/100x100?text=Product'} alt={item.name} fill className="object-cover rounded" unoptimized />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p>Qty: {item.quantity} × ₹{parseFloat(item.price).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="font-semibold">₹{(parseFloat(item.price) * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
            </div>
          ))}
          <div className="text-right text-xl font-bold">
            Total: ₹{parseFloat(cart.total).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <button
            onClick={handleCheckout}
            className="bg-secondary hover:bg-accent text-primary px-6 py-3 rounded font-semibold"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}
