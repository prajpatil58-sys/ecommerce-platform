'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { orders as ordersApi, Order } from '@/lib/api';

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    ordersApi.list(token).then(setOrders).catch(() => router.push('/login'));
  }, [router]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-gray-600">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between">
                <span className="font-semibold">Order #{o.id}</span>
                <span className="text-accent">₹{parseFloat(o.total).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <p className="text-gray-500 text-sm">Status: {o.status}</p>
              <p className="text-gray-500 text-sm">Date: {new Date(o.created_at).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
