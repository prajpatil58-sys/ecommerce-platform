'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { orders } from '@/lib/api';

export default function CheckoutPage() {
  const router = useRouter();
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    setLoading(true);
    try {
      await orders.create(address || 'Default shipping address', token);
      router.push('/orders');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <label className="block mb-2">Shipping Address</label>
      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter shipping address"
        className="w-full px-4 py-2 border rounded h-24"
      />
      <button
        onClick={handlePlaceOrder}
        disabled={loading}
        className="mt-4 w-full bg-secondary hover:bg-accent text-primary py-3 rounded font-semibold disabled:opacity-50"
      >
        {loading ? 'Placing Order...' : 'Place Order'}
      </button>
    </div>
  );
}
