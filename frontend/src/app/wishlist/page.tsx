'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    api.get('/wishlist').then((res) => {
      setItems(res);
      setLoading(false);
    });
  }, [user]);

  if (!authLoading && !user) {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-3xl mb-4">Sign in to see your favorites</h1>
        <Link href="/login" className="bg-forest text-ivory px-6 py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors">
          Sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-display text-4xl mb-8">Your favorites</h1>
      {loading ? (
        <p className="text-sage">Loading…</p>
      ) : items.length === 0 ? (
        <p className="text-[var(--text-muted)]">You haven't favorited anything yet — tap the heart icon on any product.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((w) => (
            <ProductCard key={w.productId} product={w.product} />
          ))}
        </div>
      )}
    </div>
  );
}
