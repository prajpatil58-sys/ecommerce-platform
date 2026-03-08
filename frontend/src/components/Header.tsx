'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { User } from '@/lib/api';

export function Header() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const u = localStorage.getItem('user');
      if (token && u) setUser(JSON.parse(u));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/?search=${encodeURIComponent(search)}`);
  };

  return (
    <header className="bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 py-3">
          <Link href="/" className="text-2xl font-bold text-accent hover:text-accent-hover whitespace-nowrap">
            ShopMart
          </Link>
          <form onSubmit={onSearch} className="flex-1 max-w-2xl">
            <div className="flex rounded overflow-hidden">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
                className="flex-1 px-4 py-2 text-gray-900 rounded-l"
              />
              <button type="submit" className="bg-accent text-primary px-4 py-2 font-medium hover:bg-accent-hover">
                Search
              </button>
            </div>
          </form>
          <nav className="flex items-center gap-6">
            {user ? (
              <>
                <Link href="/cart" className="flex items-center gap-1 hover:text-accent">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  Cart
                </Link>
                <Link href="/orders" className="hover:text-accent">Orders</Link>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-300">{user.name}</span>
                  <button onClick={logout} className="text-sm text-accent hover:text-accent-hover">Sign Out</button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="hover:text-accent">Sign In</Link>
                <Link href="/register" className="hover:text-accent">Register</Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
