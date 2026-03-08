'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-secondary text-gray-300 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold text-white mb-3">Get to Know Us</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent">About Us</Link></li>
              <li><Link href="/" className="hover:text-accent">Careers</Link></li>
              <li><Link href="/" className="hover:text-accent">Press</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent">Returns</Link></li>
              <li><Link href="/" className="hover:text-accent">Shipping</Link></li>
              <li><Link href="/" className="hover:text-accent">Help</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Let Us Help You</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-accent">Your Account</Link></li>
              <li><Link href="/orders" className="hover:text-accent">Your Orders</Link></li>
              <li><Link href="/" className="hover:text-accent">Track Order</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">ShopMart</h4>
            <p className="text-sm">Professional e-commerce platform. Quality products, trusted service.</p>
          </div>
        </div>
        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-sm">
          © {new Date().getFullYear()} ShopMart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
